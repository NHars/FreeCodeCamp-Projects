class Category:
    def __init__(self, name):
        self.name = name
        self.ledger = []

    #appends object(amount, description) to ledger
    def deposit(self, amount, description=""):
        self.ledger.append({'amount': amount, 'description': description})

    #checks if theres enough money
    def get_balance(self):
        return sum(category['amount'] for category in self.ledger)

    def check_funds(self, amount):
        return amount <= self.get_balance()

    #if theres enough money, withdraw
    def withdraw(self, amount, description=""):
        if self.check_funds(amount):
            self.ledger.append({"amount": -amount, "description": description})
            return True
        else:
            return False
    
    #withdraws from one category and deposits to the other
    def transfer(self, amount, category):
        if self.check_funds(amount):
            self.withdraw(amount, f"Transfer to {category.name}")
            category.deposit(amount, f"Transfer from {self.name}")
            return True
        return False

    #how it should look when printed
    def __str__(self):
        title = f"{self.name:*^30}\n"
        
        ledger_entries = ""
        for entry in self.ledger:
            description = entry['description'][:23]
            amount = f"{entry['amount']:.2f}".rjust(30 - len(description))#looked it up
            ledger_entries += f"{description}{amount}\n"
        total = f"Total: {self.get_balance():.2f}"
        
        return title + ledger_entries + total


#spend chart
def create_spend_chart(categories):
    total_spent = sum(
        sum(item['amount'] for item in category.ledger if item['amount'] < 0)
        for category in categories
    )#looked it up
    
    chart = "Percentage spent by category\n"

    spendings = [
        (category.name, sum(item['amount'] for item in category.ledger if item['amount'] < 0))
        for category in categories
    ]
    for i in range(100, -1, -10):
        chart += f"{i:3}| "  
        
        for _, spent in spendings:
            bar_height = int(spent / total_spent * 100) // 10  
            chart += "o  " if bar_height >= i // 10 else "   "
        
        chart += "\n" 
    
    chart += "    -" + "---" * len(categories) + "\n"
    
    max_name_length = max(len(category.name) for category in categories)
    
    for i in range(max_name_length):
        chart += "     "
        for category in categories:
            chart += category.name[i] if i < len(category.name) else " "  
            chart += "  " 
        
        if i < max_name_length - 1:
            chart += "\n"
    
    return chart


food = Category('Food')
food.deposit(1000, 'initial deposit')
food.withdraw(10.15, 'groceries')
food.withdraw(15.89, 'restaurant and more food for dessert')
clothing = Category('Clothing')
clothing.deposit(500, 'initial deposit')
clothing.withdraw(50.00, 'clothes')
clothing.withdraw(20.99, 'accessories')

auto = Category('Auto')
auto.deposit(2000, 'initial deposit')
auto.withdraw(150.00, 'gas')
auto.withdraw(150.00, 'repair')

food.transfer(50, clothing)
food.transfer(100, auto)

print(food)
print(clothing)
print(auto)
print(create_spend_chart([food, clothing, auto]))