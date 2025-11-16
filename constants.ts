
import type { User, WeeklyInfo, QuizQuestion, DiaryEntry } from './types';
import { PlanType } from './types';

export const initialUser: User = {
    name: 'Mamãe Coruja',
    email: 'mamae@exemplo.com',
    pregnancyWeek: 12,
    plan: PlanType.Free,
    partnerInvited: false,
};

export const weeklyData: WeeklyInfo[] = [
    { week: 4, sizeComparison: { item: 'uma semente de papoula', image: 'https://picsum.photos/seed/poppy/100' }},
    { week: 5, sizeComparison: { item: 'uma semente de laranja', image: 'https://picsum.photos/seed/orange/100' }},
    { week: 6, sizeComparison: { item: 'uma lentilha', image: 'https://picsum.photos/seed/lentil/100' }},
    { week: 7, sizeComparison: { item: 'uma amora', image: 'https://picsum.photos/seed/blackberry/100' }},
    { week: 8, sizeComparison: { item: 'uma framboesa', image: 'https://picsum.photos/seed/raspberry/100' }},
    { week: 9, sizeComparison: { item: 'uma azeitona', image: 'https://picsum.photos/seed/olive/100' }},
    { week: 10, sizeComparison: { item: 'um morango', image: 'https://picsum.photos/seed/strawberry/100' }},
    { week: 11, sizeComparison: { item: 'um figo', image: 'https://picsum.photos/seed/fig/100' }},
    { week: 12, sizeComparison: { item: 'um limão', image: 'https://picsum.photos/seed/lime/100' }},
    { week: 13, sizeComparison: { item: 'uma vagem', image: 'https://picsum.photos/seed/pea/100' }},
    { week: 14, sizeComparison: { item: 'um pêssego', image: 'https://picsum.photos/seed/peach/100' }},
    { week: 15, sizeComparison: { item: 'uma maçã', image: 'https://picsum.photos/seed/apple/100' }},
    { week: 16, sizeComparison: { item: 'um abacate', image: 'https://picsum.photos/seed/avocado/100' }},
    { week: 17, sizeComparison: { item: 'uma pera', image: 'https://picsum.photos/seed/pear/100' }},
    { week: 18, sizeComparison: { item: 'uma batata-doce', image: 'https://picsum.photos/seed/sweetpotato/100' }},
    { week: 19, sizeComparison: { item: 'uma manga', image: 'https://picsum.photos/seed/mango/100' }},
    { week: 20, sizeComparison: { item: 'uma banana', image: 'https://picsum.photos/seed/banana/100' }},
    // ... Add more weeks
];

export const quizQuestions: QuizQuestion[] = [
    {
        question: 'Com quantas semanas o coração do bebê começa a bater?',
        options: ['4 semanas', '6 semanas', '8 semanas', '10 semanas'],
        correctAnswer: '6 semanas',
        premium: false,
    },
    {
        question: 'Qual o principal nutriente para o desenvolvimento do tubo neural do bebê?',
        options: ['Vitamina C', 'Ferro', 'Ácido Fólico', 'Cálcio'],
        correctAnswer: 'Ácido Fólico',
        premium: false,
    },
    {
        question: 'O que é o "sinal de Chadwick" na gravidez?',
        options: ['Desejo por alimentos específicos', 'Aumento da sensibilidade dos seios', 'Coloração azulada do colo do útero', 'Linha escura no abdômen'],
        correctAnswer: 'Coloração azulada do colo do útero',
        premium: true,
    },
    {
        question: 'Qual o nome do primeiro cocô do bebê?',
        options: ['Mecônio', 'Lânugo', 'Vérnix', 'Colostro'],
        correctAnswer: 'Mecônio',
        premium: true,
    }
];

export const sampleDiaryEntries: DiaryEntry[] = [
    { id: 1, date: '2024-07-20', text: 'Hoje senti o primeiro chutinho! Foi mágico!', mood: 'excited', photo: 'https://picsum.photos/seed/kick/400' },
    { id: 2, date: '2024-07-15', text: 'Muito enjoo hoje de manhã. Comi uma bolacha de água e sal e melhorou.', mood: 'nauseous' },
    { id: 3, date: '2024-07-10', text: 'Fizemos o ultrassom e ouvimos o coração. Papai ficou todo emocionado.', mood: 'happy', photo: 'https://picsum.photos/seed/ultrasound/400' }
];
