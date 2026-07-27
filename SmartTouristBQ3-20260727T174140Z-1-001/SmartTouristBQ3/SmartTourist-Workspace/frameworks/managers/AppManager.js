/**
 * ==========================================================
 * Smart Tourist Framework
 * File: AppManager.js
 * Version: 1.0.0
 * Description:
 * Gestiona el ciclo de vida general de la aplicación.
 * ==========================================================
 */

"use strict";

import { BaseManager } from "./BaseManager.js";

export class AppManager extends BaseManager {

    #config = null;

    constructor() {
        super("AppManager");
    }

    initialize(config) {

        super.initialize();

        this.#config = config;

        console.log("Application configuration loaded.");

    }

    getConfig() {

        return this.#config;

    }

    isReady() {

        return this.initialized && this.started;

    }

}