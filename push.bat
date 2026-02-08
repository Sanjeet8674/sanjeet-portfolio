@echo off
git init
git add .
git commit -m "🚀 Premium portfolio update"
git remote add origin https://github.com/Sanjeet8674/sanjeet-portfolio.git
git remote set-url origin https://github.com/Sanjeet8674/sanjeet-portfolio.git
git branch -M main
git push -u origin main --force
