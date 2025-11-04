import { beforeEach, describe } from "vitest";
import { saveTodo } from "./saveTodo";
import { it, expect } from "vitest";


let todoTitle: string = "";

beforeEach(() => {
    todoTitle = "köpa mjölk";
    localStorage.clear();
})


describe("saveTodo function should save the todo title to localStorage", () => {
    it("saves the todo title correctly", () => {
        const todoTitle = "My first todo";  
        saveTodo(todoTitle);
        const savedTitle = localStorage.getItem("todoTitle");
        expect(savedTitle).toBe(todoTitle);
    })
})

