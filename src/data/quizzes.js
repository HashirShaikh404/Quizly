const quizzes = [
    {
        id: 1,
        title: 'Introduction to JavaScript',
        subject: 'Programming',
        duration: 5,
        questions: [
            {
                question: 'Which keyword is used to declare a variable in JavaScript?',
                options: ['int', 'var', 'string', 'define'],
                answer: 'var'
            },
            {
                question: 'Which symbol is used for single-line comments?',
                options: ['//', '<!-- -->', '#', '/* */'],
                answer: '//'
            },
            {
                question: 'Which method is used to display something in the console?',
                options: ['print()', 'display()', 'console.log()', 'write()'],
                answer: 'console.log()'
            },
            {
                question: 'Which data type represents true or false?',
                options: ['String', 'Boolean', 'Number', 'Array'],
                answer: 'Boolean'
            },
            {
                question: 'How do you create a function in JavaScript?',
                options: ['function myFunction()', 'create myFunction()', 'def myFunction()', 'new function()'],
                answer: 'function myFunction()'
            }
        ]
    }
]

export default quizzes