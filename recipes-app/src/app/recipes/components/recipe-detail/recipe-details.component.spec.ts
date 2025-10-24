
import { SpectatorRouting, createRoutingFactory } from "@ngneat/spectator/jest";
import { mockRecipes } from "../../../../mocks/recipes/models/recipe.model.mock";
import { routes } from "../../../app.routes";
import { provideLocationMocks } from "@angular/common/testing";
import { RecipeDetailComponent } from "@recipe/exports";
import { RecipeService } from "../../services/recipe.service";
import { recipeServiceMock } from "../../../../mocks/recipes/services/recipe.service.mock";
import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { of } from "rxjs";
import { Location } from "@angular/common";
import { UrlSegment } from "@angular/router";

describe(RecipeDetailComponent.name, () => {
  let spectator: SpectatorRouting<RecipeDetailComponent>;
  const createComponent = createRoutingFactory({
    component: RecipeDetailComponent,
    stubsEnabled: false,
    routes: [...routes],
    providers: [provideLocationMocks(), { provide: RecipeService, useValue: recipeServiceMock }, MatDialog]
  });

  beforeEach(() => {
    spectator = createComponent({
      props: {
        recipeId: mockRecipes[0].id,
      }
    });
    spectator.setRouteUrl([ new UrlSegment('recipes', { recipeId: mockRecipes[0].id })]);
  });

  it('should create the component', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('should call getRecipe from RecipeService', () => {
    const recipeServiceSpy = jest.spyOn(spectator.inject(RecipeService), 'getRecipe');
    expect(recipeServiceSpy).toHaveBeenCalledTimes(1);
    expect(recipeServiceSpy).toHaveBeenCalledWith(mockRecipes[0].id);
  });

  it('should call deleteRecipe from RecipeService', () => {
    jest.spyOn(spectator.inject<MatDialog>(MatDialog), 'open').mockReturnValue(({ afterClosed: () => of(true) } as unknown as MatDialogRef<unknown, unknown>))
    const recipeServiceSpy = jest.spyOn(spectator.inject(RecipeService), 'deleteRecipe');

    spectator.click('app-delete-button > button');

    expect(recipeServiceSpy).toHaveBeenCalledTimes(1);
    expect(recipeServiceSpy).toHaveBeenCalledWith(mockRecipes[0]);
  });

  it('should navigate after delete', async () => {
    jest.spyOn(spectator.inject<MatDialog>(MatDialog), 'open').mockReturnValue(({ afterClosed: () => of(true) } as unknown as MatDialogRef<unknown, unknown>))

    spectator.click('app-delete-button > button');

    await spectator.fixture.whenStable();

    expect(spectator.inject(Location).path()).toBe(`/recipes`);
  });
});
