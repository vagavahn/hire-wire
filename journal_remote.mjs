import { appendFile, writeFile} from 'fs/promises';

const [rawInput] = process.argv.slice(2);

console.log(rawInput);

const entry = 'Date: ' + rawInput + '\n'
                + 'Entry: ' + process.argv.slice(3).join(' ') + '\n';


if(rawInput === 'clear'){
    clearjournal();
}else if (rawInput == null){
    console.log('Error, Nothing Entered!');
}else{
    run();
}

async function clearjournal(){
    try {
        await writeFile('journal.txt', '');
        console.log('Content cleared');
    } catch (err) {
        console.error(err);
    }
}

async function run() {

    try {
        await appendFile('journal.txt', entry);
        console.log('Entry added successfully!!');

    } catch (err) {
        console.error('Error:', err);
    }
}