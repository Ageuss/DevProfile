import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  description: string;
  githubUrl: string;
  demoUrl?: string;
  technologies: string[];
  colorClass: string; // 'teal' or 'purple' based on the theme
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'Meu portfólio',
      description: 'Este projeto é um portfólio pessoal desenvolvido em Angular, com foco em apresentar experiências profissionais, habilidades técnicas e informações de contato de forma moderna e responsiva.',
      githubUrl: 'https://github.com/Ageuss/DevProfile',
      demoUrl: 'https://ageuss.github.io/DevProfile/',
      technologies: ['Angular', 'TypeScript', 'Node.js'],
      colorClass: 'teal'
    },
    {
      title: 'Projeto Album de Figurinhas',
      description: 'Projeto de um album de figurinhas para a copa do mundo, onde o usuário pode colecionar figurinhas e trocar com amigos.',
      githubUrl: 'https://github.com/Ageuss/album-copa',
      demoUrl: 'https://album-copa-o6anc0rfc-ageuss-projects.vercel.app/',
      technologies: ['React', 'TypeScript', 'Node.js', 'Next.js'],
      colorClass: 'purple'
    },
    {
      title: 'Projeto SendMessage',
      description: 'Projeto de um sistema de envio de mensagens, via Worker service, este é um projeto apenas de estudo, praticas de C#, .Net. (não completo)',
      githubUrl: 'https://github.com/Ageuss/SendMessage',
      technologies: ['C#', '.Net', 'Worker Service'],
      colorClass: 'teal'
    }
  ];
}
