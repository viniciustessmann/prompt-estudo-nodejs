const { default: chalk } = require("chalk");
const { default: inquirer } = require("inquirer");
const fs = require('fs')

function opreration() {
    inquirer
    .prompt([
        {
        type: 'list',
        name: 'action',
        message: 'O que você deseja fazer?',
        choices: ['Criar conta', 'Consultar saldo', 'Depositar', 'Sacar', 'Sair']
        }
    ])
    .then((answer) => {
        const action = answer.action;
        if (action === 'Criar conta') {
            createAccount()
            buildAccount()
        } else if (action === 'Depositar') {
            deposit()
        } else if (action === 'Sacar') {
            sake()
        } else if (action === 'Consultar saldo') {
            balance()
        } else if (action === 'Sair') {
            exit()
        }
    })
    .catch((err) => console.log(err))
}

function createAccount() {
    console.log(chalk.bgGreen.black('Parabéns por escolher nosso banco!'))
    console.log(chalk.green('Defina as opções da sua conta a seguir'))
}

function buildAccount() {
    inquirer
    .prompt([
        {
        name: 'accountName',
        message: 'Digite um nome para sua conta',
        }
    ])
    .then((answer) => {
        const accountName = answer.accountName;

        if (!fs.existsSync('accounts')) {
            fs.mkdirSync('accounts');
        }

        if (existsAccount(accountName)) {
            console.log(chalk.bgRed.black('Esta conta já existe, escolha outro nome'))
            buildAccount()
        }

        fs.writeFileSync(`accounts/${accountName}.json`, '{"balance": 0}')
        console.log(chalk.green('Esta conta foi criada'))
        opreration()
        
    })
    .catch((err) => console.log(err))
}

function exit() {
    console.log(chalk.bgBlue.black('Obrigado por usar o accounts'))
    process.exit()
}

function deposit() {
    inquirer.prompt([
        {
            name: 'accountName',
            message: 'Qual seu nome?'
        }
    ]).then( (answer) => {
        const accountName = answer.accountName

        if (!existsAccount(accountName)) {
            console.log(chalk.bgRed.black('Esta conta não existe'))
        }
        
        addBalance(accountName)
    })
    .catch(err => console.log(err));

   
}

function existsAccount(accountName) {
    return fs.existsSync(`accounts/${accountName}.json`);
}

function addBalance(accountName) {
    inquirer.prompt([
        {
            name: 'amount',
            message: 'Quanto você quer depositar?'
        }
    ]).then( (answer) => {
        const balance = getBalance(accountName);

        if (!balance) {
            console.log(chalk.bgRed.black('Esta conta não existe'));
        }

        const amount = parseFloat(balance.balance) + parseFloat(answer.amount);
        fs.writeFileSync(`accounts/${accountName}.json`, `{"balance": ${amount}}`)
        opreration()
    })
    .catch(err => console.log(err));
}

function removeBalance(accountName) {
    inquirer.prompt([
        {
            name: 'amount',
            message: 'Quanto você quer sacar?'
        }
    ]).then( (answer) => {
        const balance = getBalance(accountName);

        if (!balance) {
            console.log(chalk.bgRed.black('Esta conta não existe'));
        }

        const amount = parseFloat(balance.balance) - parseFloat(answer.amount);
        fs.writeFileSync(`accounts/${accountName}.json`, `{"balance": ${amount}}`)
        opreration()
    })
    .catch(err => console.log(err));
}

function sake() {
   inquirer.prompt([
        {
            name: 'accountName',
            message: 'Qual seu nome?'
        }
    ]).then( (answer) => {
        const accountName = answer.accountName

        if (!existsAccount(accountName)) {
            console.log(chalk.bgRed.black('Esta conta não existe'))
        }
        
        removeBalance(accountName)
    })
    .catch(err => console.log(err));
}

function getBalance(accountName) {
    return JSON.parse(fs.readFileSync(`accounts/${accountName}.json`, {
        encoding: 'utf8',
        flag: 'r',
    }));   
}

function balance() {
    inquirer.prompt([
        {
            name: 'accountName',
            message: 'Qual seu nome?'
        }
    ]).then( (answer) => {
        const accountName = answer.accountName

        if (!existsAccount(accountName)) {
            console.log(chalk.bgRed.black('Esta conta não existe'))
        }
        
        const account = getBalance(accountName)
        console.log(chalk.bgBlue.black(`Seu saldo é ${account.balance} `))
    })
    .catch(err => console.log(err));
}

opreration()