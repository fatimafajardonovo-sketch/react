// Unión de literales: solo se admiten estos 3 valores
export type Role = 'SEO' | 'Marketing' | 'Developer'  | 'IA specialist'

export interface Worker {
    id: number;
    name: string;
    rol: Role;
    email: string;
    skills: string[];
    description: string;
    projects: number[];
}

