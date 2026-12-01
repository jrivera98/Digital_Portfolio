# PortfolioFrontendApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.10.

## Development server

 1. To start a local frontend development server, run:

```bash
ng serve
```
***add master demo switch. when disabled no text displating demo will be seen***

in cmd:
cd frontend\portfolio-frontend-app
ng serve

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

2. to start backend serve:
go to java file and click 'play' symbol or run

```bash
./mvnw spring-boot:run
```
$env:JAVA_HOME = "C:\Users\sasab\Documents\Codex\2026-08-26\files-mentioned-by-the-user-prompt\work\jdk21\jdk-21.0.12.1_1"
    $env:Path = "$env:JAVA_HOME\bin;$env:Path"
    mvn -f backend/pom.xml spring-boot:run

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
