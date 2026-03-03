import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CategoryInterface, CreateCategoryInterface } from '../Models/category.interface';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private http = inject(HttpClient);
  private url = 'https://localhost:7295/api/category';

  getCategories(): Observable<CategoryInterface[]> {
    return this.http.get<CategoryInterface[]>(this.url);
  }

  CreateCategory(category: CreateCategoryInterface) {
    return this.http.post(this.url, category);
  }

  UpdateCategory(id: string, category: CreateCategoryInterface) {
    return this.http.put(`${this.url}/${id}`, category);
  }
  
}
