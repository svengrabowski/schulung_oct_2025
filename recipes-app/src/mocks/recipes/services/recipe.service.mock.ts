import { of } from "rxjs";
import { mockRecipes } from "../models/recipe.model.mock";

export const recipeServiceMock = {
  getAllRecipes: jest.fn().mockReturnValue(of([...mockRecipes])),
}
