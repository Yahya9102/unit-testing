import { add,divide } from "./calculator";
import { describe, it, expect } from "vitest";

const titleForDivivde: string = "Cannot divide by zero"

/*
describe("add function should return the sum of two numbers", () => {
    it("adds 2 + 3 to equal 5", () => {
        expect(add(2,3)).toBe(5)
    })
})

*/




describe("divide function should return the division of two numbers", () => {
    it("throws an error when dividing by zero", () => {
        expect(() => divide(2, 0)).toThrow(titleForDivivde);
    })
})




describe("divide function should return the division of two numbers", () => {
    it("throws an error when dividing by zero", () => {
        expect(divide(6, 3)).toBe(2);
    })

})
    


/*




test('1 + 2 ska vara 3', () => {
  expect(add(1,2)).toBe(3);
});

*/
