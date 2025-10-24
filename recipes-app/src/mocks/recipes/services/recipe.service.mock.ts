import { EMPTY, of } from "rxjs";
import { mockRecipes } from "../models/recipe.model.mock";
import { Recipe } from "../../../app/recipes/models/recipe.model";

export const recipeServiceMock = {
  getAllRecipes: jest.fn().mockReturnValue(of([...mockRecipes])),
  getRecipe: jest.fn().mockImplementation((id: string) => {
    const recipe = mockRecipes.find((recipe) => recipe.id === id);
    if (!recipe) {
      return EMPTY;
    }
    return of(recipe);
  }),
  updateRecipe: jest.fn().mockImplementation((recipe: Recipe) => {
    return of(recipe);
  }),
  deleteRecipe: jest.fn().mockImplementation((recipe: Recipe) => {
    return of(recipe);
  }),
}
