/**
 * ==========================================================
 * Smart Tourist Framework
 * File: router.js
 * Version: 1.0.0
 * Description:
 * Gestiona la navegación del Framework.
 * ==========================================================
 */

"use strict";

export class Router {

    static #routes = new Map();

    /**
     * Registrar una ruta.
     */
    static register(path, callback) {

        this.#routes.set(path, callback);

    }

    /**
     * Navegar hacia una ruta.
     */
    static navigate(path) {

        if (!this.#routes.has(path)) {

            console.warn(`Route not found: ${path}`);

            return;

        }

        console.log(`Navigating to: ${path}`);

        this.#routes.get(path)();

    }

    /**
     * Obtener rutas registradas.
     */
    static getRoutes() {

        return [...this.#routes.keys()];

    }

}