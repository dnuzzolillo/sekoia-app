import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";
import { Joke } from "../../../domain/models";
import { JokeTextPipe } from "../../pipes/joke-text.pipe";

@Component({
    selector: 'app-list-jokes',
    standalone: true,
    imports: [CommonModule, JokeTextPipe],
    templateUrl: './list-jokes.component.html',
    styleUrl: './list-jokes.component.scss'
})
export class ListJokesComponent {
    @Input({ required: true }) jokes: Joke[] = [];
    @Input() errorMessage: string | null = null;
    @Input() loading = false;
}
