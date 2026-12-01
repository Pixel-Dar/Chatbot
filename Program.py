name = input("What is your name? ")

while name == "" or name.isspace():
    print("Name cannot be empty.⛔ Please enter your name.")
    name = input("What is your name? ") 

print(f"Hello, {name}!")
print("Welcome to my very first chatbot!🤖")

Q1 = input("What do you want me to do? ✨৻(  •̀ ᗜ •́  ৻) (Options: 'greet', 'test', 'exit'): ")

if Q1 == "greet":
    print(f"Hello, {name}! I am your simple chatbot.🤗") 
    print("I am still a beginner,🐣 so don't mind the simplicity of this chatbot. ( ⸝⸝´꒳`⸝⸝)")
    print("Bye Bye! („• ֊ •„)੭")
elif Q1 == "test": 
    print("This is a simple test.🧠📚🧮 Note: Write the answer with a full stop at the end.")
    t = input("What is 234535 * 45? ")
    if t == "10554075.":
        print("Correct!🎉")
        print("I don't want to talk about math stuff anymore. Bye Bye!(¬_¬')")
    else:
        print("Incorrect! The correct answer is 10554075.😝 Bye Bye!")
elif Q1 == "exit":
    print("Goodbye!👋😊")
else:
    print("Invalid option.😤 BYE!")

  
