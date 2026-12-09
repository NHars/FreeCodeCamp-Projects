def arithmetic_arranger(problems, show_answers=False):
    #check for number of problems
    if len(problems) > 5:
        return "Error: Too many problems."

    #check operator
    operators = []
    for problem in problems:
        array = problem.split()
        operators.append(array[1])

    for operator in operators:
        if operator in ["*", "/"]:
            return "Error: Operator must be '+' or '-'."

    #number parts
    numbers = []
    for problem in problems:
        array=problem.split()
        numbers.append(array[0])
        numbers.append(array[2])

    #check if numbers contain digits
    for number in numbers:
        if not number.isdigit():
            return "Error: Numbers must only contain digits."

    #check if numbers are less than 4 digits    
        elif len(number) > 4:
            return "Error: Numbers cannot be more than four digits."

    #correct format
    top_row = []
    bottom_row = []
    dashes_row = []
    answers_row = []

    for i in range(0, len(numbers), 2):
        num1 = int(numbers[i])
        num2 = int(numbers[i+1])
        operator = operators[i//2]

        width = max(len(numbers[i]), len(numbers[i+1])) + 2

        top_row.append(numbers[i].rjust(width))  
        bottom_row.append(operator + " " + numbers[i+1].rjust(width - 2))  
        dashes_row.append("-" * width)  
        
        if show_answers:
            if operator == '+':
                answer = str(int(num1) + int(num2))
            else:
                answer = str(int(num1) - int(num2))
            answers_row.append(answer.rjust(width))

    problems = "    ".join(top_row) + "\n" + "    ".join(bottom_row) + "\n" + "    ".join(dashes_row)
    
    if show_answers:
        problems += "\n" + "    ".join(answers_row)
    
    return problems