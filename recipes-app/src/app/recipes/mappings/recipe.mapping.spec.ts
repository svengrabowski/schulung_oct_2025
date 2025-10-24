import {
  getEmptyRecipe,
  mapRecipeDtoArrayToRecipeArray,
  mapRecipeDtoToRecipe,
  mapRecipeToRecipeDto
} from "./recipe.mapping";
import { Recipe, RecipeDto } from "../models/recipe.model";
import { mockEmptyReipe, mockRecipeDtos, mockRecipes } from "../../../mocks/recipes/models/recipe.model.mock";

describe('RecipeMapping', () => {
  it('should map RecipeDto to Recipe model', () => {
    // Arrange
    const recipeDtos: RecipeDto[] = [...mockRecipeDtos];

    // Act
    recipeDtos.forEach((recipeDto, index) => {
     const recipe = mapRecipeDtoToRecipe(recipeDto);

     // Assert
      expect(recipe).toEqual(mockRecipes[index]);
    });
  });

  it('should map RecipeDto array to Recipe array', () => {
    // Arrange
    const recipeDtos: RecipeDto[] = [...mockRecipeDtos];

    // Act
    const recipes = mapRecipeDtoArrayToRecipeArray(recipeDtos);

    // Assert
    expect(recipes instanceof Array).toBe(true);
    expect(recipes).toEqual(mockRecipes);
  });

  it('should map Recipe to RecipeDto model', () => {
    // Arrange
    const recipes: Recipe[] = [...mockRecipes];

    // Act
    recipes.forEach((recipe, index) => {
      const recipeDto = mapRecipeToRecipeDto(recipe);

      // Assert
      expect(recipeDto).toEqual(mockRecipeDtos[index]);
    });
  });

  it('should create an empty recipe object', () => {
    const recipe = getEmptyRecipe();

    expect(recipe).toEqual(mockEmptyReipe);
  });
})
