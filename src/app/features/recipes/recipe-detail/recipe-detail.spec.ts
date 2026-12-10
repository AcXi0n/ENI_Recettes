import { ComponentFixture, TestBed } from '@angular/core/testing';
import { convertToParamMap, ActivatedRoute, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { RecipeDetail } from './recipe-detail';
import { ApiService } from '../../../services/api-service/api-service';
import { RecipeService } from '../../../services/recipe-service/recipe-service';
import { AuthService } from '../../../services/auth-service/auth-service';

describe('RecipeDetail', () => {
  let component: RecipeDetail;
  let fixture: ComponentFixture<RecipeDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecipeDetail],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ name: 'test-recipe' })),
          },
        },
        {
          provide: ApiService,
          useValue: {
            getRecipeByName: () => of({
              id: 1,
              recipe_title: 'Test recipe',
              url: '',
              record_health: '',
              vote_count: 1,
              rating: 5,
              description: 'Description',
              cuisine: 'Test',
              course: 'Plat',
              diet: '',
              prep_time: 10,
              cook_time: 20,
              ingredients: 'Ingredient',
              instructions: 'Step',
              author: 'Author',
              tags: 'Test',
              category: 'Plat',
            }),
          },
        },
        {
          provide: RecipeService,
          useValue: {
            addRating: () => {},
          },
        },
        {
          provide: AuthService,
          useValue: {
            isAuthenticated: () => false,
            login: () => {},
            logout: () => {},
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(RecipeDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
