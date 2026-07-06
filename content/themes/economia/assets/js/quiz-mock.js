/*
 * Camada de dados FIXA (mock) para as páginas de Quiz.
 * A estrutura espelha o esquema SQL (users, quizzes, questions, options, attempts).
 *
 * >>> Para ligar à API real, substitua o objeto QUIZ_DB por chamadas fetch <<<
 *     ex.: QuizAPI.getQuiz(id) -> GET /api/quizzes/:id
 *          QuizAPI.getRanking(quizId) -> GET /api/quizzes/:id/ranking
 *     mantendo o mesmo formato de objetos devolvidos abaixo.
 */
(function () {
    var QUIZ_DB = {
        // -- users --
        users: [
            { id: 1, username: 'ana.silva' },
            { id: 2, username: 'joao.mendes' },
            { id: 3, username: 'carla.n' },
            { id: 4, username: 'bruno.dev' },
            { id: 5, username: 'tiago.p' }
        ],

        // -- quizzes --
        quizzes: [
            { id: 1, title: 'Fundamentos de Engenharia de Software', description: 'Conceitos base: ciclo de vida, requisitos, modelos de processo e qualidade.', created_by: 1, is_active: true },
            { id: 2, title: 'Bases de Dados Relacionais', description: 'Modelo relacional, SQL, normalização e integridade referencial.', created_by: 1, is_active: true },
            { id: 3, title: 'Padrões de Desenho (Design Patterns)', description: 'Padrões criacionais, estruturais e comportamentais do GoF.', created_by: 2, is_active: false }
        ],

        // -- questions --
        questions: [
            { id: 1, quiz_id: 1, question_text: 'Qual modelo de processo é iterativo e incremental por definição?', question_type: 'single', points: 1, position: 1 },
            { id: 2, quiz_id: 1, question_text: 'Quais das seguintes são atividades da Engenharia de Requisitos?', question_type: 'multiple', points: 2, position: 2 },
            { id: 3, quiz_id: 1, question_text: 'O que representa a sigla "MVP" no desenvolvimento de produto?', question_type: 'single', points: 1, position: 3 },

            { id: 4, quiz_id: 2, question_text: 'Qual comando SQL remove uma tabela e a sua estrutura?', question_type: 'single', points: 1, position: 1 },
            { id: 5, quiz_id: 2, question_text: 'Quais são propriedades de uma transação (ACID)?', question_type: 'multiple', points: 2, position: 2 },

            { id: 6, quiz_id: 3, question_text: 'Qual destes é um padrão criacional?', question_type: 'single', points: 1, position: 1 }
        ],

        // -- options --
        options: [
            // Q1 (single)
            { id: 1, question_id: 1, option_text: 'Cascata (Waterfall)', is_correct: false, position: 1 },
            { id: 2, question_id: 1, option_text: 'Scrum', is_correct: true, position: 2 },
            { id: 3, question_id: 1, option_text: 'Modelo em V', is_correct: false, position: 3 },
            // Q2 (multiple)
            { id: 4, question_id: 2, option_text: 'Elicitação', is_correct: true, position: 1 },
            { id: 5, question_id: 2, option_text: 'Validação', is_correct: true, position: 2 },
            { id: 6, question_id: 2, option_text: 'Compilação', is_correct: false, position: 3 },
            { id: 7, question_id: 2, option_text: 'Especificação', is_correct: true, position: 4 },
            // Q3 (single)
            { id: 8, question_id: 3, option_text: 'Minimum Viable Product', is_correct: true, position: 1 },
            { id: 9, question_id: 3, option_text: 'Most Valuable Player', is_correct: false, position: 2 },
            { id: 10, question_id: 3, option_text: 'Model View Presenter', is_correct: false, position: 3 },

            // Q4 (single)
            { id: 11, question_id: 4, option_text: 'DELETE TABLE', is_correct: false, position: 1 },
            { id: 12, question_id: 4, option_text: 'DROP TABLE', is_correct: true, position: 2 },
            { id: 13, question_id: 4, option_text: 'REMOVE TABLE', is_correct: false, position: 3 },
            // Q5 (multiple)
            { id: 14, question_id: 5, option_text: 'Atomicidade', is_correct: true, position: 1 },
            { id: 15, question_id: 5, option_text: 'Consistência', is_correct: true, position: 2 },
            { id: 16, question_id: 5, option_text: 'Isolamento', is_correct: true, position: 3 },
            { id: 17, question_id: 5, option_text: 'Durabilidade', is_correct: true, position: 4 },
            { id: 18, question_id: 5, option_text: 'Compressão', is_correct: false, position: 5 },

            // Q6 (single)
            { id: 19, question_id: 6, option_text: 'Factory Method', is_correct: true, position: 1 },
            { id: 20, question_id: 6, option_text: 'Adapter', is_correct: false, position: 2 },
            { id: 21, question_id: 6, option_text: 'Observer', is_correct: false, position: 3 }
        ],

        // -- attempts (para o ranking; um por utilizador/quiz) --
        attempts: [
            { id: 1, user_id: 2, quiz_id: 1, score: 4, total_points: 4, finished_at: '2026-06-28T14:20:00Z' },
            { id: 2, user_id: 3, quiz_id: 1, score: 3, total_points: 4, finished_at: '2026-06-29T09:05:00Z' },
            { id: 3, user_id: 4, quiz_id: 1, score: 2, total_points: 4, finished_at: '2026-06-30T18:40:00Z' },
            { id: 4, user_id: 5, quiz_id: 1, score: 4, total_points: 4, finished_at: '2026-07-01T11:10:00Z' },

            { id: 5, user_id: 3, quiz_id: 2, score: 3, total_points: 3, finished_at: '2026-07-02T16:00:00Z' },
            { id: 6, user_id: 4, quiz_id: 2, score: 1, total_points: 3, finished_at: '2026-07-03T10:30:00Z' }
        ]
    };

    // Pequena API de acesso — mesma assinatura que a versão real deverá ter.
    var QuizAPI = {
        listQuizzes: function () { return QUIZ_DB.quizzes.slice(); },

        getQuiz: function (id) {
            return QUIZ_DB.quizzes.filter(function (q) { return q.id === id; })[0] || null;
        },

        // Perguntas (ordenadas) já com as suas opções (ordenadas)
        getQuestions: function (quizId) {
            return QUIZ_DB.questions
                .filter(function (q) { return q.quiz_id === quizId; })
                .sort(function (a, b) { return a.position - b.position; })
                .map(function (q) {
                    return Object.assign({}, q, {
                        options: QUIZ_DB.options
                            .filter(function (o) { return o.question_id === q.id; })
                            .sort(function (a, b) { return a.position - b.position; })
                    });
                });
        },

        countQuestions: function (quizId) {
            return QUIZ_DB.questions.filter(function (q) { return q.quiz_id === quizId; }).length;
        },

        totalPoints: function (quizId) {
            return QUIZ_DB.questions
                .filter(function (q) { return q.quiz_id === quizId; })
                .reduce(function (sum, q) { return sum + q.points; }, 0);
        },

        userName: function (userId) {
            var u = QUIZ_DB.users.filter(function (x) { return x.id === userId; })[0];
            return u ? u.username : 'utilizador';
        },

        // Ranking do quiz: attempts ordenados por score desc, depois mais recente
        getRanking: function (quizId) {
            return QUIZ_DB.attempts
                .filter(function (a) { return a.quiz_id === quizId; })
                .map(function (a) { return Object.assign({}, a, { username: QuizAPI.userName(a.user_id) }); })
                .sort(function (a, b) {
                    if (b.score !== a.score) { return b.score - a.score; }
                    return new Date(b.finished_at) - new Date(a.finished_at);
                });
        }
    };

    window.QUIZ_DB = QUIZ_DB;
    window.QuizAPI = QuizAPI;
})();
