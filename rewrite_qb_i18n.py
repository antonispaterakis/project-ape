import re

with open('src/engine/questionBank.ts', 'r') as f:
    content = f.read()

# Replace prompts
def replace_prompt(match):
    eng = match.group(1)
    if eng.startswith("What comes next in the sequence: "):
        gr = "Τι ακολουθεί στην ακολουθία: " + eng.split(": ")[1].replace("?", ";")
    elif eng.startswith("What comes next: "):
        gr = "Τι ακολουθεί: " + eng.split(": ")[1].replace("?", ";")
    elif "CAB" in eng:
        gr = 'Αν A = 1, B = 2, C = 3 ... Z = 26 (Αγγλικό αλφάβητο), ποιο είναι το άθροισμα των γραμμάτων στη λέξη "CAB";'
    elif "BAD" in eng:
        gr = 'Αν A = 1, B = 2, C = 3 ... Z = 26 (Αγγλικό αλφάβητο), ποιο είναι το άθροισμα των γραμμάτων στη λέξη "BAD";'
    else:
        gr = eng
    return f"prompt: {{ en: '{eng}', el: '{gr}' }}"

content = re.sub(r"prompt: '(.*?)'", replace_prompt, content)

# Replace explanations
exp_map = {
    'The pattern adds 2 each time: 2→4→6→8→10.': 'Το μοτίβο προσθέτει 2 κάθε φορά: 2→4→6→8→10.',
    'The pattern adds 5 each time.': 'Το μοτίβο προσθέτει 5 κάθε φορά.',
    'The pattern adds 10 each time.': 'Το μοτίβο προσθέτει 10 κάθε φορά.',
    'Each term is doubled.': 'Κάθε όρος διπλασιάζεται.',
    'Each term is multiplied by 3.': 'Κάθε όρος πολλαπλασιάζεται επί 3.',
    'Fibonacci sequence.': 'Ακολουθία Fibonacci.',
    'The difference between terms increases by 1 each time (+1, +2, +3, +4, +5).': 'Η διαφορά μεταξύ των όρων αυξάνεται κατά 1 κάθε φορά (+1, +2, +3, +4, +5).',
    'Sequence of perfect squares (1², 2², 3², 4², 5², 6²).': 'Ακολουθία τέλειων τετραγώνων (1², 2², 3², 4², 5², 6²).',
    '3 + 1 + 2 = 6.': '3 + 1 + 2 = 6.',
    '2 + 1 + 4 = 7.': '2 + 1 + 4 = 7.',
    'Sequence of perfect cubes (1³, 2³, 3³, 4³, 5³).': 'Ακολουθία τέλειων κύβων (1³, 2³, 3³, 4³, 5³).',
    'Pattern n * 2 + 2.': 'Μοτίβο n * 2 + 2.',
    'Pattern n * 3 + 1.': 'Μοτίβο n * 3 + 1.',
    'Factorial sequence (1!, 2!, 3!, 4!, 5!, 6!).': 'Ακολουθία παραγοντικών (1!, 2!, 3!, 4!, 5!, 6!).',
    'Each row contains a single repeating shape.': 'Κάθε γραμμή περιέχει ένα επαναλαμβανόμενο σχήμα.',
    'Each row rotates the symbols one position to the left.': 'Κάθε γραμμή περιστρέφει τα σύμβολα μία θέση προς τα αριστερά.',
    'Latin square: each shape once per row and column.': 'Λατινικό τετράγωνο: κάθε σχήμα εμφανίζεται μία φορά ανά γραμμή και στήλη.',
    'Column pattern: outline → filled → alternate form.': 'Μοτίβο στήλης: περίγραμμα → γεμάτο → εναλλακτική μορφή.',
    'Column pattern: 1 shape → 2 shapes → 3 shapes.': 'Μοτίβο στήλης: 1 σχήμα → 2 σχήματα → 3 σχήματα.',
    'Column pattern: 1 symbol → 2 symbols → 3 symbols.': 'Μοτίβο στήλης: 1 σύμβολο → 2 σύμβολα → 3 σύμβολα.',
    'Union of symbols in each row and column is {●, ■, ▲, ◆}.': 'Η ένωση των συμβόλων σε κάθε γραμμή και στήλη είναι {●, ■, ▲, ◆}.',
    'Union of symbols in each row and column is {○, □, △, ◇}.': 'Η ένωση των συμβόλων σε κάθε γραμμή και στήλη είναι {○, □, △, ◇}.',
    'Union of symbols in each row and column is {★, ☆, ✦, ✧}.': 'Η ένωση των συμβόλων σε κάθε γραμμή και στήλη είναι {★, ☆, ✦, ✧}.',
}

def replace_explanation(match):
    eng = match.group(1)
    gr = exp_map.get(eng, eng)
    return f"explanation: {{ en: '{eng}', el: '{gr}' }}"

content = re.sub(r"explanation: '(.*?)'", replace_explanation, content)

with open('src/engine/questionBank.ts', 'w') as f:
    f.write(content)

