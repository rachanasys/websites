for i in range(5):

    question=input('Enter your question: ')
    print()
    answer=input('Enter answer: ')
    def tagit(question,answer):
        h=f'<h4>{question}</h4>\n<p>{answer}</p>'
        return h
    print(tagit(question,answer))