JavaScript
class AIScriptAnalyzer {
  constructor(script) {
    this.script = script;
    this.tokens = [];
    this.parsedScript = [];
    this.automationRules = [];
  }

  tokenize() {
    const scriptLines = this.script.split('\n');
    scriptLines.forEach((line) => {
      const trimmedLine = line.trim();
      if (trimmedLine.startsWith('//')) return; // ignore comments
      const tokens = trimmedLine.split(/\s+/);
      tokens.forEach((token) => this.tokens.push(token));
    });
  }

  parseScript() {
    const scriptCommands = this.tokens.filter((token) => token !== '');
    const commandMap = {
      'if': this.parseIfStatement,
      'while': this.parseWhileStatement,
      'switch': this.parseSwitchStatement,
    };

    scriptCommands.forEach((command) => {
      if (command in commandMap) {
        commandMap[command](scriptCommands);
      } else {
        console.log(`Unknown command: ${command}`);
      }
    });
  }

  parseIfStatement(commands) {
    const condition = commands.shift();
    const thenClause = commands.shift();
    const elseClause = commands.find((command) => command === 'else');
    const ifStatement = {
      type: 'if',
      condition,
      thenClause,
      elseClause,
    };
    this.parsedScript.push(ifStatement);
  }

  parseWhileStatement(commands) {
    const condition = commands.shift();
    const loopBody = commands.find((command) => command === 'do');
    const whileStatement = {
      type: 'while',
      condition,
      loopBody,
    };
    this.parsedScript.push(whileStatement);
  }

  parseSwitchStatement(commands) {
    const expression = commands.shift();
    const cases = [];
    let defaultCase;
    commands.forEach((command) => {
      if (command.startsWith('case')) {
        const caseValue = command.split('case ')[1];
        cases.push({
          value: caseValue,
          commands: [],
        });
      } else if (command === 'default') {
        defaultCase = {};
      }
    });
    const switchStatement = {
      type: 'switch',
      expression,
      cases,
      defaultCase,
    };
    this.parsedScript.push(switchStatement);
  }

  analyzeAutomationRules() {
    this.parsedScript.forEach(( statement) => {
      if (statement.type === 'if') {
        this.automationRules.push({
          type: 'conditional',
          condition: statement.condition,
          thenClause: statement.thenClause,
          elseClause: statement.elseClause,
        });
      } else if (statement.type === 'while') {
        this.automationRules.push({
          type: 'loop',
          condition: statement.condition,
          loopBody: statement.loopBody,
        });
      } else if (statement.type === 'switch') {
        this.automationRules.push({
          type: 'switch',
          expression: statement.expression,
          cases: statement.cases,
          defaultCase: statement.defaultCase,
        });
      }
    });
  }

  getAutomationRules() {
    return this.automationRules;
  }
}

const script = `if (temperature > 25) {
  turn_on_fan();
} else {
  turn_off_fan();
}

while (humidity > 60) {
  do {
    turn_on_dehumidifier();
  }
}

switch (day_of_week) {
  case 'Monday':
    turn_on_alarm();
    break;
  case 'Sunday':
    turn_off_alarm();
    break;
  default:
    do_nothing();
}`;

const analyzer = new AIScriptAnalyzer(script);
analyzer.tokenize();
analyzer.parseScript();
analyzer.analyzeAutomationRules();
console.log(analyzer.getAutomationRules());