export const translations = {
  en: {
    // General
    'module.workingMemory': 'Working Memory',
    'module.processingSpeed': 'Processing Speed',
    'module.spatialLogic': 'Spatial Logic',
    'question.counter': 'Question {{current}} of {{total}}',
    'time.up': "Time's up!",
    'action.skip': 'Skip Question',
    
    // Welcome Screen
    'welcome.title': 'Adaptive Psychometric Engine',
    'welcome.subtitle': 'Project APE',
    'welcome.desc1': 'This test uses Item Response Theory (IRT) to dynamically adjust difficulty based on your performance.',
    'welcome.desc2': 'There are 3 modules: Working Memory, Processing Speed, and Spatial Logic.',
    'welcome.desc3': 'You have a strict time limit for each question. Dawdling will penalise your score.',
    'welcome.button': 'Begin Evaluation',

    // Instruction Screen
    'instruction.title': 'Module {{number}}: {{name}}',
    'instruction.wm.1': 'A sequence of symbols will appear briefly.',
    'instruction.wm.2': 'Memorize the sequence, then type it in REVERSE order.',
    'instruction.ps.1': 'Identify the pattern in the sequence or solve the problem.',
    'instruction.ps.2': 'Select the correct missing element.',
    'instruction.sl.1': 'Analyze the spatial relationships in the 3x3 grid.',
    'instruction.sl.2': 'Select the missing cell to complete the pattern.',
    'instruction.button': 'Start Module',

    // Modules
    'module.wm.input.placeholder': 'Enter sequence in reverse...',
    'module.wm.button': 'Submit',
    'module.ps.select': 'Select an option',

    // Transition Screen
    'transition.title': 'Module Complete',
    'transition.score': 'Score for {{fromModule}}: {{score}}',
    'transition.next': 'Preparing next module: {{toModule}}',
    'transition.button': 'Continue',

    // Results Dashboard
    'results.title': 'Evaluation Complete',
    'results.iq.title': 'Estimated IQ',
    'results.iq.range': 'Confidence Interval (68%)',
    'results.table.module': 'Module',
    'results.table.raw': 'Raw Score',
    'results.table.scaled': 'Scaled Score',
    'results.table.time': 'Avg Time',
    'results.table.span': 'Max Span',
    'results.table.span.na': '-',
    'results.disclaimer': 'Note: This 15-question rapid assessment provides a rough estimate of cognitive performance based on limited data. A clinically valid IQ score requires a comprehensive, proctored evaluation taking several hours.',
    'results.button.retake': 'Return to Home',
  },
  el: {
    // General
    'module.workingMemory': 'Μνήμη Εργασίας',
    'module.processingSpeed': 'Ταχύτητα Επεξεργασίας',
    'module.spatialLogic': 'Χωρική Λογική',
    'question.counter': 'Ερώτηση {{current}} από {{total}}',
    'time.up': 'Τέλος χρόνου!',
    'action.skip': 'Παράλειψη',
    
    // Welcome Screen
    'welcome.title': 'Προσαρμοστική Ψυχομετρική Μηχανή',
    'welcome.subtitle': 'Project APE',
    'welcome.desc1': 'Αυτό το τεστ χρησιμοποιεί τη Θεωρία Απόκρισης Στοιχείου (IRT) για να προσαρμόσει δυναμικά τη δυσκολία με βάση την απόδοσή σας.',
    'welcome.desc2': 'Υπάρχουν 3 ενότητες: Μνήμη Εργασίας, Ταχύτητα Επεξεργασίας, και Χωρική Λογική.',
    'welcome.desc3': 'Υπάρχει αυστηρό χρονικό όριο για κάθε ερώτηση. Η καθυστέρηση θα μειώσει τη βαθμολογία σας.',
    'welcome.button': 'Εναρξη Αξιολογησης',

    // Instruction Screen
    'instruction.title': 'Ενότητα {{number}}: {{name}}',
    'instruction.wm.1': 'Μια ακολουθία συμβόλων θα εμφανιστεί για λίγο.',
    'instruction.wm.2': 'Απομνημονεύστε την ακολουθία και στη συνέχεια πληκτρολογήστε την με ΑΝΤΙΣΤΡΟΦΗ σειρά.',
    'instruction.ps.1': 'Εντοπίστε το μοτίβο στην ακολουθία ή λύστε το πρόβλημα.',
    'instruction.ps.2': 'Επιλέξτε το σωστό στοιχείο που λείπει.',
    'instruction.sl.1': 'Αναλύστε τις χωρικές σχέσεις στο πλέγμα 3x3.',
    'instruction.sl.2': 'Επιλέξτε το κελί που λείπει για να ολοκληρώσετε το μοτίβο.',
    'instruction.button': 'Εναρξη Ενοτητας',

    // Modules
    'module.wm.input.placeholder': 'Εισάγετε την ακολουθία αντίστροφα...',
    'module.wm.button': 'Υποβολή',
    'module.ps.select': 'Επιλέξτε μια επιλογή',

    // Transition Screen
    'transition.title': 'Ολοκλήρωση Ενότητας',
    'transition.score': 'Βαθμολογία για {{fromModule}}: {{score}}',
    'transition.next': 'Προετοιμασία επόμενης ενότητας: {{toModule}}',
    'transition.button': 'Συνεχεια',

    // Results Dashboard
    'results.title': 'Η Αξιολόγηση Ολοκληρώθηκε',
    'results.iq.title': 'Εκτιμώμενο IQ',
    'results.iq.range': 'Διάστημα Εμπιστοσύνης (68%)',
    'results.table.module': 'Ενότητα',
    'results.table.raw': 'Αρχικός Βαθμός',
    'results.table.scaled': 'Σχετικός Βαθμός',
    'results.table.time': 'Μέσος Χρόνος',
    'results.table.span': 'Μέγιστο Μήκος',
    'results.table.span.na': '-',
    'results.disclaimer': 'Σημείωση: Αυτή η γρήγορη αξιολόγηση 15 ερωτήσεων παρέχει μια κατά προσέγγιση εκτίμηση της γνωστικής απόδοσης. Ένα κλινικά έγκυρο σκορ IQ απαιτεί μια ολοκληρωμένη αξιολόγηση υπό την επίβλεψη ειδικού, η οποία διαρκεί αρκετές ώρες.',
    'results.button.retake': 'Επιστροφη στην Αρχικη',
  }
} as const;

export type TranslationKey = keyof typeof translations['en'];
