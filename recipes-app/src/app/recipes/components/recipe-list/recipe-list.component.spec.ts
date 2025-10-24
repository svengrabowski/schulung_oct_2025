import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecipeListComponent } from "@recipe/exports";
import { RecipeService } from "../../services/recipe.service";
import { recipeServiceMock } from "../../../../mocks/recipes/services/recipe.service.mock";
import { mockRecipes } from "../../../../mocks/recipes/models/recipe.model.mock";
import { provideRouter } from "@angular/router";
import { of } from "rxjs";

describe(RecipeListComponent.name, () => {
  let fixture: ComponentFixture<RecipeListComponent>;
  let componentInstance: RecipeListComponent;
  let recipeService: RecipeService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecipeListComponent],
      providers: [
        provideRouter([]),
        {
          provide: RecipeService,
          useValue: recipeServiceMock,
        }
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(RecipeListComponent);
    componentInstance = fixture.componentInstance;
    recipeService = TestBed.inject(RecipeService);
  });

  it('should create the app', () => {
    expect(componentInstance).toBeTruthy();
  });

  it('should call getAllRecipes from RecipeService', () => {
    const getAllRecipesSpy = jest.spyOn(recipeService, 'getAllRecipes');

    expect(getAllRecipesSpy).toHaveBeenCalledTimes(1);
  });

  it('should render one app-recipe-list-item for each recipe returned from RecipeService', () => {
    const recipeCount = mockRecipes.length;
    const nativeElement = fixture.nativeElement as HTMLElement;

    fixture.detectChanges();

    const items = nativeElement.querySelectorAll('app-recipe-list-item');
    expect(items.length).toEqual(recipeCount);
  });

  it('should render no app-recipe-list-item when no recipe is returned from RecipeService', () => {
    jest.spyOn(recipeService, 'getAllRecipes').mockReturnValueOnce(of([]));

    fixture = TestBed.createComponent(RecipeListComponent);
    const nativeElement = fixture.nativeElement as HTMLElement;

    fixture.detectChanges();

    const items = nativeElement.querySelectorAll('app-recipe-list-item');
    expect(items.length).toEqual(0);
  });

  it('should render text "Keine Rezepte vorhanden" when no recipe is returned from RecipeService', () => {
    jest.spyOn(recipeService, 'getAllRecipes').mockReturnValueOnce(of([]));

    fixture = TestBed.createComponent(RecipeListComponent);
    const nativeElement = fixture.nativeElement as HTMLElement;

    fixture.detectChanges();

    const item = nativeElement.querySelector('p');
    expect(item?.textContent).toContain('Keine Rezepte vorhanden');
  });
});
