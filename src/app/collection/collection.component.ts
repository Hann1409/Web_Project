import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CollectionService } from '../service/collection.service';
import { Collection } from '../models/product.interface';

@Component({
    selector: 'app-collection',
    standalone: false,
    templateUrl: './collection.component.html',
    styleUrl: './collection.component.css'
})
export class CollectionComponent implements OnInit {
    collections: Collection[] = [];
    loading: boolean = true;
    error: string = '';

    constructor(
        private router: Router,
        private collectionService: CollectionService
    ) { }

    ngOnInit(): void {
        this.loadCollections();
    }

    loadCollections(): void {
        this.loading = true;
        this.collectionService.getCollections()
            .subscribe({
                next: (data) => {
                    this.collections = data;
                    this.loading = false;
                },
                error: (error) => {
                    this.error = 'Error loading collections. Please try again later.';
                    this.loading = false;
                    console.error('Error:', error);
                }
            });
    }

    navigateToCollection(collectionId: string): void {
        this.router.navigate(['/collection', collectionId]);
    }
}