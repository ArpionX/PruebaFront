import { Component, inject, OnInit, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CategoryService } from '../../services/category.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CategoryInterface, CreateCategoryInterface } from '../../Models/category.interface';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-category',
  imports: [FormField],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class CategoryComponent implements OnInit {
  private categoryService = inject(CategoryService);
  categories = signal<CategoryInterface[]>([]);
  public boton = signal(false);
  public botonUpdate = signal(false);
  public abrirModal = signal(false);
  public abrirModalUpdate = signal(false);

  categoryModel = signal<CreateCategoryInterface>({
    name: '',
  });
  CategoryModelUpdate = signal<CategoryInterface>({
    id: '',
    name: '',
    isActive: true,
  });
  categoryForm = form(this.categoryModel);
  categoryFormUpdate = form(this.CategoryModelUpdate);
  selectedCategoryId = signal<CategoryInterface | null>(null);

  ngOnInit() {
    this.categoryService.getCategories().subscribe((data) => {
      this.categories.set(data);
    });
  }
  showCategories() {
    this.boton.set(!this.boton());
  }
  showModal() {
    this.abrirModal.set(!this.abrirModal());
  }
  showModalUpdate(category: CategoryInterface) {
    this.selectedCategoryId.set(category);

    this.CategoryModelUpdate.set({
      id: category.id,
      name: category.name,
      isActive: category.isActive,
    });

    this.abrirModalUpdate.set(!this.abrirModalUpdate());
  }

  onSubmit() {
    const formData = this.categoryModel();

    this.categoryService.CreateCategory(formData).subscribe(() => {
      this.categoryModel.set({
        name: '',
      });
    });
    this.categoryModel.set({
      name: '',
    });
  }

  onUpdate(id: string) {
    const formData = this.CategoryModelUpdate();
    this.categoryService.UpdateCategory(id, formData).subscribe(() => {
      this.CategoryModelUpdate.set({
        id: '',
        name: '',
        isActive: true,
      });
    });
  }
}
