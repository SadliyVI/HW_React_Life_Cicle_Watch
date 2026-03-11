# Домашнее задание к занятию React: Жизненный цикл и HTTP

## Мировые часы (React + Vite + TypeScript)

[![Deploy to GitHub Pages](https://github.com/SadliyVI/HW_React_Life_Cicle_Watch/actions/workflows/main.yml/badge.svg)](https://github.com/SadliyVI/HW_React_Life_Cicle_Watch/actions/workflows/main.yml)

Приложение “Мировые часы” на **React + Vite + TypeScript**, реализовано **классовыми компонентами**.  
Можно добавлять часы с названием города и смещением относительно UTC, часы обновляются каждую секунду. При удалении часы корректно очищают таймер (`clearInterval` в `componentWillUnmount`).

## Возможности

- Добавление города и временной зоны (UTC offset, число, допускаются дробные значения)
- Отображение времени и аналоговых часов
- Обновление каждую секунду
- Удаление часов с корректной очисткой интервалов (без утечек памяти)

## Online demo

[![Online demo](public/demo.jpg)](https://sadliyvi.github.io/HW_React_Life_Cicle_Watch/)
