var Game = (function() {
    'use strict';

    var instance = {
        ui: {},
        lastUpdateTime: 0,
        intervals: {},
        uiComponents: [],
        logoAnimating: true,
        timeSinceAutoSave: 0,
        activeNotifications: {},
        lastFixedUpdate: new Date().getTime(),
        // Space Company Inc.: the game only runs while it is open on screen and
        // the start menu is closed. Nothing is simulated while you're away.
        paused: true,
        started: false
    };

    // the longest step one frame may simulate: time away is never caught up
    var MAX_STEP_MS = 1000;

    instance.update_frame = function(time) {
        var delta = time - Game.lastUpdateTime;
        Game.lastUpdateTime = time;
        if (delta > MAX_STEP_MS) { delta = MAX_STEP_MS; }
        if (!Game.paused || !Game.started) {
            Game.update(delta);
        }

        // This ensures that we wait for the browser to "catch up" to drawing and other events
        window.requestAnimationFrame(Game.update_frame);
    };

    instance.update = function(delta) {
        for (var name in this.intervals) {
            var data = this.intervals[name];
            data.e += delta;
            if (data.e > data.d) {
                data.c(this, data.e / 1000);
                data.e = 0;
            }
        }
    };

    instance.createInterval = function(name, callback, delay) {
        this.intervals[name] = {c: callback, d: delay, e: 0}
    };

    instance.deleteInterval = function(name) {
        delete this.intervals[name];
    };

    instance.fixedUpdate = function() {
        var currentTime = new Date().getTime();
        var delta = (currentTime - this.lastFixedUpdate) / 1000;
        this.lastFixedUpdate = currentTime;

        // paused (start menu showing or the app in the background): no progress
        if (this.paused || document.hidden) {
            return;
        }
        if (delta > MAX_STEP_MS / 1000) { delta = MAX_STEP_MS / 1000; }
        if (delta <= 0) { return; }

        refreshPerSec(delta);
        gainResources(delta);
        fixStorageRounding();
    };

    instance.fastUpdate = function(self, delta) {
        refreshWonderBars();
        checkRedCost();

        updateResourceEfficiencyDisplay();
        updateEnergyEfficiencyDisplay();
        updateScienceEfficiencyDisplay();
        updateBatteryEfficiencyDisplay();

        legacyRefreshUI();

        self.ui.updateBoundElements(delta);

        self.resources.update(delta);
        self.buildings.update(delta);
        self.tech.update(delta);
        self.settings.update(delta);

        self.updateAutoSave(delta);

        if(delta > 1) {
            console.log("You have been away for " + Game.utils.getTimeDisplay(delta));
        }
    };

    instance.slowUpdate = function(self, delta) {
        refreshConversionDisplay();
        refreshTimeUntilLimit();
        gainAutoEmc();

        checkStorages();

        self.updateTime(delta);

        self.achievements.update(delta);
        self.statistics.update(delta);
    };

    instance.uiUpdate = function(self, delta) {
        for(var i = 0; i < self.uiComponents.length; i++) {
            self.uiComponents[i].update(delta);
        }
    };

    instance.updateTime = function(delta) {
        Game.statistics.add('sessionTime', delta);
        Game.statistics.add('timePlayed', delta);
    };

    instance.SAVE_KEY = "spacecompanyinc.save";

    // quiet: no "Game Saved" notification (used when leaving and for GitHub saves)
    instance.save = function(quiet) {
        var data = {
            lastFixedUpdate: this.lastFixedUpdate
        };

        this.achievements.save(data);
        this.statistics.save(data);
        this.resources.save(data);
        this.buildings.save(data);
        this.tech.save(data);
        this.settings.save(data);
        this.interstellar.save(data);
        this.stargaze.save(data);
        this.updates.save(data);

        data = legacySave(data);

        try { localStorage.setItem(this.SAVE_KEY, JSON.stringify(data)); } catch (e) { console.warn(e); }
        if (window.SCI && SCI.onSaved) { SCI.onSaved(data); }
        if (quiet !== true) {
            Game.notifyInfo('Game Saved', 'Saved on this device' + (window.SCI && SCI.linked() ? ' and queued for GitHub' : ''));
        }
        console.log('Game Saved');

        return data;
    };

    instance.load = function() {
        var data = null;
        try { data = JSON.parse(localStorage.getItem(this.SAVE_KEY)); } catch (e) { data = null; }

        if(data && data !== null) {
            this.achievements.load(data);
            this.statistics.load(data);
            this.resources.load(data);
            this.buildings.load(data);
            this.stargaze.load(data);
            this.tech.load(data);
            this.interstellar.load(data); 
            this.updates.load(data);

            legacyLoad(data);

            this.settings.load(data);

            // Space Company Inc.: no offline gains. Time away is never simulated.
            this.lastFixedUpdate = new Date().getTime();
        }

        console.log("Load Successful");
    };

    instance.updateUI = function(self){
        Game.settings.updateCompanyName();
        refreshResources();
        refreshResearches();
        refreshTabs();

        updateCost();
        updateDysonCost();
        updateFuelProductionCost();
        updateLabCost();
        updateWonderCost();

        if(Game.constants.enableMachineTab === true){
            $('#machineTopTab').show();
        }

        $('#versionLabel').text(versionNumber);

        self.interstellar.redundantChecking();
    }

    instance.deleteSave = function() {
        var deleteSave = prompt("Are you sure you want to delete this save? It is irreversible! If so, type 'DELETE' into the box.");

        if(deleteSave === "DELETE") {
            localStorage.removeItem(this.SAVE_KEY);
            if (window.SCI && SCI.onHardReset) { SCI.onHardReset(); }

            alert("Deleted Save");
            window.location.reload();
        }
        else {
            alert("Deletion Cancelled");
        }
    };

    instance.loadDelay = function (self, delta) {
        document.getElementById("game").className = "container";

        self.deleteInterval("Loading");

        registerLegacyBindings();
        self.ui.updateAutoDataBindings();

        // Initialize first
        self.achievements.initialise();
        self.statistics.initialise();
        self.resources.initialise();
        self.buildings.initialise();
        self.tech.initialise();
        self.interstellar.initialise();
        self.stargaze.initialise();

        // Now load
        self.load();

        self.settings.initialise();

        for(var i = 0; i < self.uiComponents.length; i++) {
            self.uiComponents[i].initialise();
        }

        self.updateUI(self);

        // Display what has changed since last time
        self.updates.initialise();

        // Then start the main loops
        self.createInterval("Fast Update", self.fastUpdate, 100);
        self.createInterval("Slow Update", self.slowUpdate, 1000);
        self.createInterval("UI Update", self.uiUpdate, 100);

        // Do this in a setInterval so it gets called even when the window is inactive
        // (fixedUpdate itself does nothing while the game is paused or hidden)
        self.lastFixedUpdate = new Date().getTime();
        window.setInterval(function(){ Game.fixedUpdate(); },100);

        self.started = true;
        console.debug("Load Complete");
        if (window.SCI && SCI.onGameReady) { SCI.onGameReady(); }

    };

    instance.notifyInfo = function(title, message) {
        if(title == "Game Saved" && Game.settings.entries.saveNotifsEnabled == false){
            return;
        }
        if(Game.settings.entries.notificationsEnabled === true){
            this.activeNotifications.info = SCI.notify(title, message, 'info');
        }
    };

    instance.notifySuccess = function(title, message) {
        if(Game.settings.entries.notificationsEnabled === true){
            this.activeNotifications.success = SCI.notify(title, message, 'success');
        }
    };

    instance.notifyStorage = function() {
        if(Game.settings.entries.notificationsEnabled === true){
            this.activeNotifications.storage = SCI.notify("Storage Full!", 'You will no longer collect resources when they are full.', 'warning');
        }
    };

    instance.removeExcess = function(array, id){
        var check = false;
        for(var i = array.length; i > 0 ; i--){
            if(array[i] === id){
                if(check === false){
                    check = true;
                }
                else{
                    check = true;
                    array.splice(i, 1);
                }
            }
        }
    }

    instance.updateAutoSave = function(delta) {
        this.timeSinceAutoSave += delta;

        var element = $('#autoSaveTimer');
        var timeSinceSaveInMS = this.timeSinceAutoSave * 1000;
        var timeLeft = Game.settings.entries.autoSaveInterval - timeSinceSaveInMS;

        if (timeLeft <= 15000) {
            element.show();
            if(timeLeft <= 5000){
                element.text("Autosaving in " + (timeLeft / 1000).toFixed(1) + " seconds");
            }
            else{
                element.text("Autosaving in " + (timeLeft / 1000).toFixed(0) + " seconds");
            }
        } else {
            element.hide();
        }

        if(timeLeft < 100) {
            this.save();
            this.timeSinceAutoSave = 1;
        }
    };

    instance.start = function() {
        if (this.starting) { return; }
        this.starting = true;

        $('[data-toggle="tooltip"]').tooltip();

        console.debug("Loading Game");

        this.createInterval("Loading", this.loadDelay, 300);

        this.update_frame(0);
    };

    return instance;
}());

// Space Company Inc.: the start menu (js/shell.js) starts the game when you press Continue.
