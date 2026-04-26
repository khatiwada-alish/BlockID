import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

# Replace colors
replacements = {
    'bg-midnight': 'bg-surface',
    'bg-navy': 'bg-surface-container',
    'text-white': 'text-on-surface',
    'text-slate-200': 'text-on-surface-variant',
    'text-slate-300': 'text-on-surface-variant',
    'text-slate-400': 'text-on-surface-variant',
    'text-slate-500': 'text-on-surface-variant',
    'text-slate-600': 'text-on-surface-variant',
    'bg-gradient-to-br from-midnight via-navy to-midnight': 'bg-surface',
    'bg-gradient-to-br from-navy via-midnight to-navy': 'bg-surface-container-low',
    'bg-teal-500': 'bg-primary text-white',
    'hover:bg-teal-600': 'hover:bg-primary-container',
    'hover:bg-teal-400': 'hover:bg-primary-container',
    'text-teal-500': 'text-primary',
    'text-teal-400': 'text-primary',
    'text-teal-600': 'text-primary',
    'bg-teal-100': 'bg-surface-container-highest',
    'text-gold': 'text-gold',
    'bg-slate-50': 'bg-surface-container-low',
    'bg-white/5': 'bg-surface-container',
    'bg-white/10': 'bg-surface-container-highest',
    'border-white/10': 'border-transparent',
    'border-white/20': 'border-transparent',
    'backdrop-blur-sm': 'glass-panel',
    'rounded-2xl': 'rounded-[2rem]',
    'rounded-xl': 'rounded-3xl',
    'rounded-lg': 'rounded-2xl',
    'shadow-lg': 'shadow-[0_8px_30px_rgb(0,0,0,0.04)]',
    'shadow-xl': 'shadow-[0_20px_40px_rgb(0,0,0,0.06)]',
    'shadow-2xl': 'shadow-[0_30px_60px_rgb(0,0,0,0.08)]'
}

for old, new in replacements.items():
    content = content.replace(old, new)

# Fix some specific issues
content = content.replace('bg-white', 'bg-surface-container-lowest')
content = content.replace('border-slate-200', 'border-transparent')
content = content.replace('border-slate-100', 'border-transparent')

with open('src/App.tsx', 'w') as f:
    f.write(content)
print("Updated App.tsx successfully")
