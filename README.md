## 👨‍💻 Autor
Michał Mondry

## ⚠️ Ważne info o API Key
W repozytorium nie ma pliku `.env` (ze względów bezpieczeństwa). 
Aby uruchomić projekt, utwórz plik `.env` i wpisz tam klucz podany w komentarzu do zadania na Moodle lub użyj własnego klucza OpenWeatherMap.

# Aplikacja Pogodowa (React + Redux + Tailwind)

Projekt zaliczeniowy z kursu Programowanie Frontend. Aplikacja umożliwia sprawdzanie pogody bieżącej oraz prognozy 5-dniowej dla dowolnego miasta na świecie.

## 🚀 Technologie
Projekt został wykonany przy użyciu:
* **React** (Vite.js) - biblioteka interfejsu
* **Redux Toolkit** - zarządzanie stanem globalnym (jednostki, ulubione miasta)
* **React Router** - nawigacja (SPA)
* **Axios** - komunikacja z API OpenWeatherMap
* **Tailwind CSS** - stylowanie (Glassmorphism UI)
* **LocalStorage** - zapisywanie ustawień użytkownika

## ⚙️ Wymagania i Uruchomienie

Aby uruchomić projekt na swoim komputerze:

1. Upewnij się, że masz zainstalowane **Node.js**.
2. Otwórz terminal w folderze projektu.
3. Zainstaluj zależności:

   npm install
   
4. Utwórz plik .env w głównym katalogu i dodaj swój klucz API OpenWeatherMap (jeśli nie został dołączony):

VITE_API_KEY=twoj_klucz_api

5. Uruchom aplikację:

npm run dev

