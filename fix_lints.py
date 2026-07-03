import re
import os

def replace_in_file(path, find_replacements):
    with open(path, 'r') as f:
        content = f.read()
    for find, replace in find_replacements:
        content = content.replace(find, replace)
    with open(path, 'w') as f:
        f.write(content)

# LanguageContext.tsx
replace_in_file('src/i18n/LanguageContext.tsx', [
    ("import React, { createContext, useContext, useState, ReactNode } from 'react';", 
     "/* eslint-disable react-refresh/only-export-components */\nimport React, { createContext, useContext, useState, ReactNode } from 'react';")
])

# App.tsx
with open('src/App.tsx', 'r') as f:
    app_content = f.read()
app_content = app_content.replace("// eslint-disable-next-line react-hooks/exhaustive-deps\n  const handleAnswer", "const handleAnswer")
app_content = app_content.replace("import { useLanguage } from './i18n/LanguageContext';", "import { useLanguage } from './i18n/LanguageContext';\nimport type { TranslationKey } from './i18n/translations';")
app_content = app_content.replace("as any", "as TranslationKey")
with open('src/App.tsx', 'w') as f:
    f.write(app_content)

# Modules
modules = [
    'src/components/ProcessingSpeedModule.tsx',
    'src/components/SpatialLogicModule.tsx',
    'src/components/WorkingMemoryModule.tsx'
]
for mod in modules:
    with open(mod, 'r') as f:
        content = f.read()
    content = content.replace("import { useLanguage } from '../i18n/LanguageContext';", "import { useLanguage } from '../i18n/LanguageContext';\nimport type { TranslationKey } from '../i18n/translations';")
    content = content.replace("as any", "as TranslationKey")
    with open(mod, 'w') as f:
        f.write(content)

# TransitionScreen.tsx
with open('src/components/TransitionScreen.tsx', 'r') as f:
    trans_content = f.read()
trans_content = trans_content.replace("import { useLanguage } from '../i18n/LanguageContext';", "import { useLanguage } from '../i18n/LanguageContext';\nimport type { TranslationKey } from '../i18n/translations';")
trans_content = trans_content.replace("const toName =", "// const toName =")
trans_content = trans_content.replace("as any", "as TranslationKey")
with open('src/components/TransitionScreen.tsx', 'w') as f:
    f.write(trans_content)

