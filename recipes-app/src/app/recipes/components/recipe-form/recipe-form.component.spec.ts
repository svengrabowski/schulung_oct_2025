import { SpectatorRouting, createRoutingFactory } from "@ngneat/spectator/jest";
import { routes } from "../../../app.routes";
import { provideLocationMocks } from "@angular/common/testing";
import { RecipeFormComponent } from "@recipe/exports";
import { RecipeService } from "../../services/recipe.service";
import { recipeServiceMock } from "../../../../mocks/recipes/services/recipe.service.mock";
import { mockRecipes } from "../../../../mocks/recipes/models/recipe.model.mock";

describe(RecipeFormComponent.name, () => {
  let spectator: SpectatorRouting<RecipeFormComponent>;
  const createComponent = createRoutingFactory({
    component: RecipeFormComponent,
    stubsEnabled: false,
    routes: [...routes],
    providers: [provideLocationMocks(), { provide: RecipeService, useValue: recipeServiceMock }]
  });

  beforeEach(() => spectator = createComponent());

  it('should create the component', () => {
    expect(spectator.component).toBeTruthy();
  });

  describe('new recipe', () => {
    it('should have header text "Neues Rezept"', () => {
      expect(spectator.query<HTMLElement>('h1')?.textContent).toEqual('Neues Rezept');
    });
  });

  describe('recipe to edit', () => {

    it('should have header text "Rezept bearbeiten"', () => {
      spectator.setInput('recipeId', mockRecipes[0].id);
      expect(spectator.query<HTMLElement>('h1')?.textContent).toEqual('Rezept bearbeiten');
    });

    it('should call getRecipe from RecipeService', () => {
      const recipeServiceSpy = jest.spyOn(spectator.inject(RecipeService), 'getRecipe');
      spectator.setInput('recipeId', mockRecipes[0].id);
      expect(recipeServiceSpy).toHaveBeenCalledTimes(1);
      expect(recipeServiceSpy).toHaveBeenCalledWith(mockRecipes[0].id);
    });

    it('should prefill the form', () => {
      spectator.setInput('recipeId', mockRecipes[0].id);
      const nameInput = spectator.query<HTMLInputElement>('input[formControlName="name"]') ?? undefined;

      expect(nameInput?.value).toEqual(mockRecipes[0].name);
    });
  });

  describe('form validation', () => {
    describe('name field', () => {
      it('should show error when no value provided', () => {
        const nameInput = spectator.query<HTMLInputElement>('input[formControlName="name"]') ?? undefined;
        spectator.focus(nameInput);
        spectator.blur(nameInput);

        expect(spectator.query<HTMLElement>('mat-error > app-form-error > span')?.textContent).toEqual('Bitte gib einen Wert ein.');
      });

      it('should show error when value is to short', () => {
        const nameInput = spectator.query<HTMLInputElement>('input[formControlName="name"]') ?? undefined;
        spectator.focus(nameInput);
        spectator.typeInElement('te', nameInput);
        spectator.blur(nameInput);

        expect(spectator.query<HTMLElement>('mat-error > app-form-error > span')?.textContent).toEqual('Der Wert muss mindestens 3 Zeichen lang sein.');
      });

      it('should be valid', () => {
        const nameInput = spectator.query<HTMLInputElement>('input[formControlName="name"]') ?? undefined;
        spectator.focus(nameInput);
        spectator.typeInElement('test', nameInput);
        spectator.blur(nameInput);

        expect(spectator.query<HTMLElement>('mat-error > app-form-error > span')?.textContent).toBeFalsy();
      });
    });
  });

  describe('submit', () => {
    it('should call updateRecipe from RecipeService', () => {
      jest.useFakeTimers();
      const recipeServiceSpy = jest.spyOn(spectator.inject(RecipeService), 'updateRecipe');

      spectator.setInput('recipeId', mockRecipes[0].id);
      spectator.click('button[type="submit"]');

      expect(recipeServiceSpy).toHaveBeenCalledTimes(1);
      expect(recipeServiceSpy).toHaveBeenCalledWith({ ...mockRecipes[0], lastEdited: new Date().toISOString() });
    });
  });

  afterEach(() => {
    jest.useRealTimers();
  })
});
