/**
 * ==========================================================
 * Smart Tourist Framework
 * File: CapabilityManager.js
 * Version: 1.0.0
 * Description:
 * Gestiona las capacidades disponibles del dispositivo.
 * ==========================================================
 */

"use strict";

import { BaseManager } from "./BaseManager.js";
import { Environment } from "../core/environment.js";

export class CapabilityManager extends BaseManager {

    #capabilities = {};

    constructor() {
        super("CapabilityManager");
    }

    initialize() {

        super.initialize();

        this.#capabilities = Environment.getInfo();

        console.log("Capabilities detected.");

    }

    getAll() {

        return this.#capabilities;

    }

    has(capability) {

        return Boolean(this.#capabilities[capability]);

    }

}