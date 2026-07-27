/**
 * ==========================================================
 * Smart Tourist Framework
 * File: BaseManager.js
 * Version: 1.0.0
 * Description:
 * Clase base para todos los Managers del Framework.
 * ==========================================================
 */

"use strict";

export class BaseManager {

    constructor(name) {
        this.name = name;
        this.initialized = false;
        this.started = false;
    }

    initialize() {
        this.initialized = true;
        console.log(`${this.name} initialized.`);
    }

    start() {
        this.started = true;
        console.log(`${this.name} started.`);
    }

    stop() {
        this.started = false;
        console.log(`${this.name} stopped.`);
    }

    destroy() {
        this.initialized = false;
        console.log(`${this.name} destroyed.`);
    }

    getStatus() {
        return {
            name: this.name,
            initialized: this.initialized,
            started: this.started
        };
    }

}