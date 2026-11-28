// Unión de literales: solo se admiten estos 3 valores
export type StudentStatus = 'Active' | 'Inactive' | 'Graduated';


export interface Student {
    id: number;
    name: string;
    surname: string;
    email: string;
    course: string;
    level: string;
    status: StudentStatus;
    interests: string[];
    description: string;
    birthDate?: Date;
}