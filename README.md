Student Hub Portal – Frontend Demo-Projekt
Student Hub ist eine frontend-basierte Demo-Webanwendung, die ein zentrales Portal für Studierende simuliert. Ziel des Projekts ist es, eine übersichtliche und benutzerfreundliche Plattform bereitzustellen, über die Studierende ihre Profildaten, Dokumente und wichtige akademische Informationen verwalten können.
Die Anwendung wurde mit React und Vite entwickelt und folgt einer komponentenbasierten Architektur, die Wartbarkeit und Skalierbarkeit gewährleistet. Für das globale State-Management wird die React Context API mit Custom Hooks eingesetzt. Aktuell basiert das Projekt vollständig auf Dummy-/Mock-Daten und dient als Frontend-Prototyp bzw. Proof of Concept.
Hauptfunktionen
•	Dashboard
o	Anzeige aktueller Nachrichten zu Visa, Zulassung, Fristen und Universitätsankündigungen.
o	Benachrichtigungsbereich mit Statusinformationen zu Bewerbungen und Universitäten.
o	Klar strukturierte Übersicht für schnellen Informationszugriff.
•	Studentenprofil
o	Anzeige und Bearbeitung persönlicher Daten wie Name, E-Mail, Telefonnummer und Adresse.
o	Akademische Informationen wie Universität, Studiengang und Studenten-ID.
o	Saubere Trennung zwischen persönlichen und studienbezogenen Daten.
o	Vorbereitung für zukünftige Backend-Integration.
•	Dokumentenverwaltung
o	Hochladen, Anzeigen, Bearbeiten und Löschen von Dokumenten.
o	Statuskennzeichnung der Dokumente (Verifiziert, Ausstehend, Abgelehnt).
o	Kategorisierung nach Identität, Ausbildung, Berufserfahrung und Sprache.
o	Suchfunktion zur schnellen Dokumentenfindung.
•	Kontaktformular
o	Vollständig gestaltetes Kontaktformular mit Validierung.
o	Zustimmung zu Datenschutz und AGB erforderlich.
o	Benutzerfreundliches Layout für reale Nutzungsszenarien.
•	Wiederverwendbare UI-Komponenten
o	Modulare Komponenten für Tabellen, Karten, Formulare, Buttons und Status-Badges.
o	Einheitliches Design über alle Seiten hinweg.
Verwendete Technologien
•	React (Hooks)
•	Vite
•	React Context API
•	Bootstrap
•	JavaScript (ES6+)
•	CSS / Bootstrap Utilities


Projektziel
Dieses Projekt wurde als Frontend-Demoanwendung entwickelt, um folgende Aspekte zu demonstrieren:
•	Moderne React-Entwicklung mit Hooks
•	State-Management mit Context Provider
•	Saubere und skalierbare Projekt- und Ordnerstruktur
•	UI/UX-Design für studienbezogene Webportale
•	Vorbereitung auf spätere API- und Backend-Integration
Die aktuelle Version nutzt Dummy-Daten, ist jedoch so aufgebaut, dass eine echte Backend-Anbindung mit minimalem Aufwand möglich ist.
Geplante Erweiterungen
•	Anbindung an ein Backend (REST API)
•	Authentifizierung und Benutzerrollen
•	Echtes Dokumenten-Upload-Handling
•	Formularübermittlung über API
•	Pagination und erweiterte Filterfunktionen
•	Performance- und Accessibility-Optimierungen


Projekt lokal ausführen

Um das Projekt lokal zu starten, gehe wie folgt vor:

# Abhängigkeiten installieren
npm install

# Entwicklungsserver starten
npm run dev


Die Anwendung ist anschließend unter
http://localhost:5173 erreichbar.