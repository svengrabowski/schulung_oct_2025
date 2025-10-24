import { RecipeListItemComponent } from "./recipe-list-item.component";
import { SpectatorRouting, createRoutingFactory } from "@ngneat/spectator/jest";
import { mockRecipes } from "../../../../mocks/recipes/models/recipe.model.mock";
import { MatCardHeader, MatCardSubtitle, MatCardTitle } from "@angular/material/card";
import { routes } from "../../../app.routes";
import { provideLocationMocks } from "@angular/common/testing";
import { Location } from '@angular/common';

const baseUrl = "http://localhost";

describe(RecipeListItemComponent.name, () => {
  let spectator: SpectatorRouting<RecipeListItemComponent>;
  const createComponent = createRoutingFactory({
    component: RecipeListItemComponent,
    stubsEnabled: false,
    routes: [...routes],
    providers: [provideLocationMocks()]
  });

  beforeEach(() => spectator = createComponent({
    props: {
      recipe: mockRecipes[0],
    }
  }));

  it('should create the component', () => {
    expect(spectator.component).toBeTruthy();
  });

  describe('header', () => {
    it('should render a mat-card-header', () => {
      expect(spectator.queryAll(MatCardHeader).length).toBe(1);
    });

    it('should render a img inside mat-card-header', () => {
      const img = spectator.query('mat-card-header > img') as HTMLImageElement;
      expect(img.src).toBe(`${baseUrl}${mockRecipes[0].img}`);
    });

    it('should render a title inside mat-card-header', () => {
      expect(spectator.query(MatCardTitle)).toBeTruthy();
    });

    it('should render subtitle img inside mat-card-header', () => {
      expect(spectator.query(MatCardSubtitle)).toBeTruthy();
    });
  });

  describe('actions', () => {
    it('should render a link to recipe details', () => {
      const anchor = spectator.query<HTMLAnchorElement>('mat-card-actions > a');
      expect(anchor?.href).toBe(`${baseUrl}/recipes/${mockRecipes[0].id}`);
    });

    it('should navigate to recipe details page', async () => {
      expect(spectator.inject(Location).path()).toBe('/recipes');

      spectator.click('mat-card-actions > a');

      await spectator.fixture.whenStable();

      expect(spectator.inject(Location).path()).toBe(`/recipes/${mockRecipes[0].id}`);
    })
  });
});
