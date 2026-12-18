
def reverse_string(s):
    
    if len(s) == 0:
        return s

    
    return reverse_string(s[1:]) + s[0]


def is_palindrome(s):
    reversed_str = reverse_string(s)

    if s == reversed_str:
        return True
    else:
        return False


# Main program
string = input("Enter a string: ")

reversed_str = reverse_string(string)

print("Reversed String:", reversed_str)

if is_palindrome(string):
    print("It is a Palindrome")
else:
    print("It is not a Palindrome")
