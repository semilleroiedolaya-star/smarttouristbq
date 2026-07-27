/**
 * ==========================================================
 * Smart Tourist Framework
 * File: bootstrap.js
 * Version: 1.0.0
 * ==========================================================
 */

"use strict";

import { Config } from "./config.js";
import { AppManager } from "../managers/AppManager.js";

export class Bootstrap {

    static #config = null;
    static #appManager = null;

    static start() {

        console.log("==================================");
        console.log(" Smart Tourist Framework");
        console.log(" Bootstrapping...");
        console.log("==================================");

        this.loadConfiguration();
        this.initialize();

        console.log("Framework initialized successfully.");

    }

    static loadConfiguration() {

        this.#config = Config.load();

        console.log("Configuration loaded.");

    }

    static initialize() {

        console.log("Initializing core services...");

        // Crear AppManager
        this.#appManager = new AppManager();

        // Inicializar con la configuración
        this.#appManager.initialize(this.#config);

        // Iniciar
        this.#appManager.start();

    }

    static getConfig() {
        return this.#config;
    }

    static getAppManager() {
        return this.#appManager;
    }

}