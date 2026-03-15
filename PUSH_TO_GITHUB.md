# Выложить проект в репозиторий my-website-portfolio

1. **Создай репозиторий на GitHub**
   - Открой https://github.com/new
   - Repository name: `my-website-portfolio`
   - Public, без README / .gitignore (репозиторий пустой)
   - Create repository

2. **Подключи remote и запушь** (подставь свой GitHub-username вместо `YOUR_USERNAME`):

```bash
cd /Users/sava/Desktop/Programming/my-portfolio

git remote add origin https://github.com/YOUR_USERNAME/my-website-portfolio.git
git push -u origin main
```

Если используешь SSH:

```bash
git remote add origin git@github.com:YOUR_USERNAME/my-website-portfolio.git
git push -u origin main
```

После этого проект будет в https://github.com/YOUR_USERNAME/my-website-portfolio
