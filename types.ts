
export enum PlanType {
    Free = 'free',
    Monthly = 'monthly',
    Quarterly = 'quarterly',
    Annual = 'annual'
}

export interface User {
    name: string;
    email: string;
    pregnancyWeek: number;
    plan: PlanType;
    partnerInvited: boolean;
}

export interface WeeklyInfo {
    week: number;
    sizeComparison: {
        item: string;
        image: string;
    };
}

export interface QuizQuestion {
    question: string;
    options: string[];
    correctAnswer: string;
    premium: boolean;
}

export interface DiaryEntry {
    id: number;
    date: string;
    text: string;
    photo?: string;
    mood: 'happy' | 'sad' | 'tired' | 'excited' | 'nauseous';
}
