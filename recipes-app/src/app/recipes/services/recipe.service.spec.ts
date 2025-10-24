import { RecipeService } from "./recipe.service";
import { createHttpFactory, HttpMethod, SpectatorHttp } from "@ngneat/spectator/jest";
import { mockRecipeDtos, mockRecipes } from "../../../mocks/recipes/models/recipe.model.mock";

jest.mock('../../../environments/environment', () => ({
  environment: {
    apiBaseUrl: '',
    production: false
  }
}));

describe(RecipeService.name, () => {
  let spectator: SpectatorHttp<RecipeService>;
  const createHttp = createHttpFactory(RecipeService);

  beforeEach(() => spectator = createHttp());

  it('should call "recipes" endpoint with HTTP.GET Method', () => {
    spectator.service.getAllRecipes().subscribe();
    spectator.expectOne('recipes', HttpMethod.GET);
  });

  it('should call "recipes/:id" endpoint with HTTP.GET Method', () => {
    spectator.service.getRecipe(mockRecipes[0].id).subscribe();
    spectator.expectOne(`recipes/${mockRecipes[0].id}`, HttpMethod.GET);
  });

  it('should call "recipes" endpoint with HTTP.POST Method and recipeDto in the Body', () => {
    spectator.service.addNewRecipe(mockRecipes[0]).subscribe();

    const req = spectator.expectOne('recipes', HttpMethod.POST);
    expect(req.request.body).toEqual(mockRecipeDtos[0]);
  });

  it('should call "recipes/:id" endpoint with HTTP.PUT Method and recipeDto in the Body', () => {
    spectator.service.updateRecipe(mockRecipes[0]).subscribe();
    const req = spectator.expectOne(`recipes/${mockRecipes[0].id}`, HttpMethod.PUT);
    expect(req.request.body).toEqual(mockRecipeDtos[0]);
  });

  it('should call "recipes/:id" endpoint with HTTP.DELETE Method', () => {
    spectator.service.deleteRecipe(mockRecipes[0]).subscribe();
    spectator.expectOne(`recipes/${mockRecipes[0].id}`, HttpMethod.DELETE);
  });
});
