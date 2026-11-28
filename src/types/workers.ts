// Unión de literales: solo se admiten estos 3 valores. Si hay más opciones, sólo hay que añadirlas
export type Role = 'SEO' | 'Marketing' | 'Developer'  | 'IA specialist';

// Define la forma que deben de cumplir los objetos que deben de cumplir trabajadores de este ejemplo
export interface Worker {
    //id; identificador numerico, entre otras cosas es el key que usamos cuando hagamos el map
    id: number;
    name: string;
    role: Role;
    email: string;
    skills: string[];
    description: string;
    projects: number[];
    available: boolean;
}

