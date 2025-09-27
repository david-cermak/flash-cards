import { Card } from '@/components/StudySession';

export const sampleDecks = {
  spanish: {
    name: "Spanish Basics",
    description: "Essential Spanish vocabulary for beginners",
    cards: [
      {
        id: "sp1",
        front: "Hello",
        back: "Hola",
        interval: 1,
        repetitions: 0,
        easeFactor: 2.5
      },
      {
        id: "sp2", 
        front: "Thank you",
        back: "Gracias",
        interval: 1,
        repetitions: 0,
        easeFactor: 2.5
      },
      {
        id: "sp3",
        front: "How are you?",
        back: "¿Cómo estás?",
        interval: 1,
        repetitions: 0,
        easeFactor: 2.5
      },
      {
        id: "sp4",
        front: "Good morning",
        back: "Buenos días",
        interval: 1,
        repetitions: 0,
        easeFactor: 2.5
      },
      {
        id: "sp5",
        front: "Goodbye",
        back: "Adiós",
        interval: 1,
        repetitions: 0,
        easeFactor: 2.5
      },
      {
        id: "sp6",
        front: "Please",
        back: "Por favor",
        interval: 1,
        repetitions: 0,
        easeFactor: 2.5
      },
      {
        id: "sp7",
        front: "Excuse me",
        back: "Disculpe",
        interval: 1,
        repetitions: 0,
        easeFactor: 2.5
      },
      {
        id: "sp8",
        front: "I don't understand",
        back: "No entiendo",
        interval: 1,
        repetitions: 0,
        easeFactor: 2.5
      }
    ] as Card[]
  },
  
  javascript: {
    name: "JavaScript Fundamentals", 
    description: "Core JavaScript concepts and syntax",
    cards: [
      {
        id: "js1",
        front: "What does 'const' keyword do?",
        back: "Declares a block-scoped constant that cannot be reassigned",
        interval: 1,
        repetitions: 0,
        easeFactor: 2.5
      },
      {
        id: "js2",
        front: "What is a closure?",
        back: "A function that has access to variables in its outer lexical scope",
        interval: 1,
        repetitions: 0,
        easeFactor: 2.5
      },
      {
        id: "js3",
        front: "What does '===' operator do?",
        back: "Strict equality comparison (checks both value and type)",
        interval: 1,
        repetitions: 0,
        easeFactor: 2.5
      },
      {
        id: "js4",
        front: "What is hoisting?",
        back: "Moving variable and function declarations to the top of their scope",
        interval: 1,
        repetitions: 0,
        easeFactor: 2.5
      },
      {
        id: "js5",
        front: "What is the difference between let and var?",
        back: "let is block-scoped, var is function-scoped",
        interval: 1,
        repetitions: 0,
        easeFactor: 2.5
      }
    ] as Card[]
  },

  history: {
    name: "World History",
    description: "Important dates and events in world history", 
    cards: [
      {
        id: "hist1",
        front: "When did World War II end?",
        back: "1945",
        interval: 1,
        repetitions: 0,
        easeFactor: 2.5
      },
      {
        id: "hist2",
        front: "Who painted the Mona Lisa?",
        back: "Leonardo da Vinci",
        interval: 1,
        repetitions: 0,
        easeFactor: 2.5
      },
      {
        id: "hist3",
        front: "When did the Berlin Wall fall?",
        back: "1989",
        interval: 1,
        repetitions: 0,
        easeFactor: 2.5
      },
      {
        id: "hist4",
        front: "Who was the first person to walk on the moon?",
        back: "Neil Armstrong",
        interval: 1,
        repetitions: 0,
        easeFactor: 2.5
      }
    ] as Card[]
  }
};