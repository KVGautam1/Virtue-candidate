package com.virtuehire.dataloader;

import com.virtuehire.model.Question;
import com.virtuehire.repository.QuestionRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class NodeJSDataLoader implements CommandLineRunner {

    private final QuestionRepository questionRepository;

    public NodeJSDataLoader(QuestionRepository questionRepository) {
        this.questionRepository = questionRepository;
    }

    @Override
    public void run(String... args) throws Exception {

        

        int EASY = 1, MEDIUM = 2, HARD = 3;

        List<Question> questions = Arrays.asList(

            // ================= NODE.JS — EASY (30) =================
            new Question(EASY, "Node.js is built on which JavaScript engine?",
                    Arrays.asList("V8", "SpiderMonkey", "Chakra", "JavaScriptCore"), "V8", "Node.js"),
            new Question(EASY, "Which file is used to define Node.js project dependencies?",
                    Arrays.asList("package.json", "app.js", "index.js", "node_modules"), "package.json", "Node.js"),
            new Question(EASY, "Which module is used for file system operations in Node.js?",
                    Arrays.asList("fs", "path", "http", "os"), "fs", "Node.js"),
            new Question(EASY, "Which module helps create HTTP server in Node.js?",
                    Arrays.asList("http", "fs", "url", "net"), "http", "Node.js"),
            new Question(EASY, "Node.js runs on which environment?",
                    Arrays.asList("Server-side", "Client-side", "Both", "Browser only"), "Server-side", "Node.js"),
            new Question(EASY, "Which keyword is used to import modules in Node.js?",
                    Arrays.asList("require", "import", "include", "use"), "require", "Node.js"),
            new Question(EASY, "Which command installs a Node.js package?",
                    Arrays.asList("npm install", "node install", "npm run", "node add"), "npm install", "Node.js"),
            new Question(EASY, "Which file contains Node.js executable?",
                    Arrays.asList("node", "npm", "package.json", "index.js"), "node", "Node.js"),
            new Question(EASY, "Which function schedules callback execution asynchronously?",
                    Arrays.asList("setTimeout", "console.log", "require", "process.exit"), "setTimeout", "Node.js"),
            new Question(EASY, "Which object provides information about the current Node.js process?",
                    Arrays.asList("process", "global", "module", "exports"), "process", "Node.js"),
            new Question(EASY, "Which module allows path manipulations in Node.js?",
                    Arrays.asList("path", "fs", "http", "os"), "path", "Node.js"),
            new Question(EASY, "Node.js uses which programming language?",
                    Arrays.asList("JavaScript", "Python", "Java", "C++"), "JavaScript", "Node.js"),
            new Question(EASY, "Which function stops Node.js process immediately?",
                    Arrays.asList("process.exit()", "process.stop()", "exit()", "stop()"), "process.exit()", "Node.js"),
            new Question(EASY, "Which global object provides console logging?",
                    Arrays.asList("console", "log", "process", "global"), "console", "Node.js"),
            new Question(EASY, "Node.js modules are cached after first load? True or False?",
                    Arrays.asList("True", "False", "Depends", "None"), "True", "Node.js"),
            new Question(EASY, "Which module provides operating system info?",
                    Arrays.asList("os", "http", "path", "fs"), "os", "Node.js"),
            new Question(EASY, "Which module provides query string parsing?",
                    Arrays.asList("querystring", "url", "fs", "path"), "querystring", "Node.js"),
            new Question(EASY, "Which keyword exports module functions?",
                    Arrays.asList("module.exports", "exports", "require", "import"), "module.exports", "Node.js"),
            new Question(EASY, "Node.js event-driven architecture is based on:",
                    Arrays.asList("Event Loop", "Threads", "Callbacks", "Promises"), "Event Loop", "Node.js"),
            new Question(EASY, "Which module handles streams in Node.js?",
                    Arrays.asList("stream", "fs", "net", "http"), "stream", "Node.js"),
            new Question(EASY, "Which module is used for TCP networking?",
                    Arrays.asList("net", "http", "tcp", "socket"), "net", "Node.js"),
            new Question(EASY, "Which global object provides timers in Node.js?",
                    Arrays.asList("global", "process", "console", "setTimeout"), "global", "Node.js"),
            new Question(EASY, "Which property stores current working directory?",
                    Arrays.asList("process.cwd()", "process.dir", "process.path", "process.current"), "process.cwd()", "Node.js"),
            new Question(EASY, "Which method reads a file asynchronously?",
                    Arrays.asList("fs.readFile()", "fs.read()", "fs.readSync()", "fs.open()"), "fs.readFile()", "Node.js"),
            new Question(EASY, "Which method writes data to a file asynchronously?",
                    Arrays.asList("fs.writeFile()", "fs.write()", "fs.writeSync()", "fs.appendFile()"), "fs.writeFile()", "Node.js"),
            new Question(EASY, "Which object provides environment variables?",
                    Arrays.asList("process.env", "global.env", "os.env", "module.env"), "process.env", "Node.js"),
            new Question(EASY, "Which method appends data to a file?",
                    Arrays.asList("fs.appendFile()", "fs.writeFile()", "fs.write()", "fs.add()"), "fs.appendFile()", "Node.js"),
            new Question(EASY, "Which method resolves file paths?",
                    Arrays.asList("path.resolve()", "path.join()", "path.normalize()", "path.absolute()"), "path.resolve()", "Node.js"),
            new Question(EASY, "Which global object in Node.js provides access to command-line arguments?",
                    Arrays.asList("process.argv", "global.args", "console.args", "os.argv"), "process.argv", "Node.js"),

            new Question(EASY, "Node.js is non-blocking or blocking?",
                    Arrays.asList("Non-blocking", "Blocking", "Depends", "Both"), "Non-blocking", "Node.js"),

            // ================= NODE.JS — MEDIUM (30) =================
            new Question(MEDIUM, "Which module helps create a web server with Express?",
                    Arrays.asList("express", "http", "fs", "path"), "express", "Node.js"),
            new Question(MEDIUM, "Which method sends JSON response in Express?",
                    Arrays.asList("res.json()", "res.send()", "res.sendFile()", "res.write()"), "res.json()", "Node.js"),
            new Question(MEDIUM, "Which module is used to parse cookies in Node.js?",
                    Arrays.asList("cookie-parser", "express", "fs", "path"), "cookie-parser", "Node.js"),
            new Question(MEDIUM, "Which module manages session in Express?",
                    Arrays.asList("express-session", "express", "session", "cookie-session"), "express-session", "Node.js"),
            new Question(MEDIUM, "Which method reads query parameters in Express?",
                    Arrays.asList("req.query", "req.params", "req.body", "req.get"), "req.query", "Node.js"),
            new Question(MEDIUM, "Which method reads URL parameters in Express?",
                    Arrays.asList("req.params", "req.query", "req.body", "req.get"), "req.params", "Node.js"),
            new Question(MEDIUM, "Which method handles POST request body in Express?",
                    Arrays.asList("req.body", "req.params", "req.query", "req.post"), "req.body", "Node.js"),
            new Question(MEDIUM, "Which module helps with CORS in Node.js?",
                    Arrays.asList("cors", "express", "http", "fs"), "cors", "Node.js"),
            new Question(MEDIUM, "Which method stops the server in Node.js?",
                    Arrays.asList("server.close()", "server.stop()", "server.exit()", "server.kill()"), "server.close()", "Node.js"),
            new Question(MEDIUM, "Which module is used to handle environment variables?",
                    Arrays.asList("dotenv", "fs", "os", "path"), "dotenv", "Node.js"),
            new Question(MEDIUM, "Which module is used for compression middleware?",
                    Arrays.asList("compression", "express", "fs", "http"), "compression", "Node.js"),
            new Question(MEDIUM, "Which method sends a file to client in Express?",
                    Arrays.asList("res.sendFile()", "res.send()", "res.json()", "res.file()"), "res.sendFile()", "Node.js"),
            new Question(MEDIUM, "Which module parses incoming request bodies in Express 4.16+?",
                    Arrays.asList("express.json()", "body-parser", "fs", "http"), "express.json()", "Node.js"),
            new Question(MEDIUM, "Which method sets HTTP headers in Express?",
                    Arrays.asList("res.set()", "res.header()", "res.writeHead()", "res.headers()"), "res.set()", "Node.js"),
            new Question(MEDIUM, "Which module helps manage file uploads?",
                    Arrays.asList("multer", "express", "fs", "http"), "multer", "Node.js"),
            new Question(MEDIUM, "Which method pipes readable stream to writable stream?",
                    Arrays.asList("readable.pipe(writable)", "readable.write(writable)", "stream.pipe()", "readable.send(writable)"), "readable.pipe(writable)", "Node.js"),
            new Question(MEDIUM, "Which event indicates server is ready to accept connections?",
                    Arrays.asList("listening", "connection", "ready", "start"), "listening", "Node.js"),
            new Question(MEDIUM, "Which method is used to handle uncaught exceptions?",
                    Arrays.asList("process.on('uncaughtException')", "process.catch()", "process.error()", "process.exception()"), "process.on('uncaughtException')", "Node.js"),
            new Question(MEDIUM, "Which module provides child process functionalities?",
                    Arrays.asList("child_process", "process", "fs", "net"), "child_process", "Node.js"),
            new Question(MEDIUM, "Which module is used to create TCP client/server?",
                    Arrays.asList("net", "http", "fs", "path"), "net", "Node.js"),
            new Question(MEDIUM, "Which method kills a child process?",
                    Arrays.asList("child.kill()", "child.exit()", "child.stop()", "child.close()"), "child.kill()", "Node.js"),
            new Question(MEDIUM, "Which method resolves promises in Node.js?",
                    Arrays.asList("Promise.resolve()", "Promise.then()", "Promise.catch()", "Promise.all()"), "Promise.resolve()", "Node.js"),
            new Question(MEDIUM, "Which method rejects promises in Node.js?",
                    Arrays.asList("Promise.reject()", "Promise.resolve()", "Promise.catch()", "Promise.all()"), "Promise.reject()", "Node.js"),
            new Question(MEDIUM, "Which method waits for multiple promises?",
                    Arrays.asList("Promise.all()", "Promise.resolve()", "Promise.catch()", "Promise.finally()"), "Promise.all()", "Node.js"),
            new Question(MEDIUM, "Which module helps handle HTTPS requests?",
                    Arrays.asList("https", "http", "fs", "net"), "https", "Node.js"),
            new Question(MEDIUM, "Which method logs unhandled promise rejections?",
                    Arrays.asList("process.on('unhandledRejection')", "process.catch()", "process.error()", "process.exception()"), "process.on('unhandledRejection')", "Node.js"),
            new Question(MEDIUM, "Which module handles zlib compression?",
                    Arrays.asList("zlib", "compression", "fs", "http"), "zlib", "Node.js"),
            new Question(MEDIUM, "Which method sets response status code in Express?",
                    Arrays.asList("res.status()", "res.code()", "res.setStatus()", "res.sendStatus()"), "res.status()", "Node.js"),
            new Question(MEDIUM, "Which module helps parse URL strings in Node.js?",
                    Arrays.asList("url", "path", "querystring", "fs"), "url", "Node.js"),
            new Question(MEDIUM, "Which method reads JSON file synchronously?",
                    Arrays.asList("fs.readFileSync()", "fs.readFile()", "fs.read()", "fs.open()"), "fs.readFileSync()", "Node.js"),

            // ================= NODE.JS — HARD (30) =================
            new Question(HARD, "Which Node.js API provides worker threads?",
                    Arrays.asList("worker_threads", "cluster", "child_process", "process"), "worker_threads", "Node.js"),
            new Question(HARD, "Which method is used to fork a new process?",
                    Arrays.asList("child_process.fork()", "child_process.spawn()", "child_process.exec()", "child_process.create()"), "child_process.fork()", "Node.js"),
            new Question(HARD, "Which API handles multi-core scaling?",
                    Arrays.asList("cluster", "worker_threads", "child_process", "os"), "cluster", "Node.js"),
            new Question(HARD, "Which method asynchronously reads a directory?",
                    Arrays.asList("fs.readdir()", "fs.readDir()", "fs.readDirSync()", "fs.readDirAsync()"), "fs.readdir()", "Node.js"),
            new Question(HARD, "Which method converts Buffer to string?",
                    Arrays.asList("buffer.toString()", "buffer.toBuffer()", "buffer.string()", "buffer.convert()"), "buffer.toString()", "Node.js"),
            new Question(HARD, "Which method converts string to Buffer?",
                    Arrays.asList("Buffer.from()", "Buffer.toString()", "Buffer.convert()", "Buffer.create()"), "Buffer.from()", "Node.js"),
            new Question(HARD, "Which method sets interval asynchronously?",
                    Arrays.asList("setInterval()", "setTimeout()", "setImmediate()", "process.nextTick()"), "setInterval()", "Node.js"),
            new Question(HARD, "Which method executes a callback immediately after I/O events?",
                    Arrays.asList("setImmediate()", "setTimeout()", "process.nextTick()", "setInterval()"), "setImmediate()", "Node.js"),
            new Question(HARD, "Which method queues a callback before I/O events?",
                    Arrays.asList("process.nextTick()", "setImmediate()", "setTimeout()", "setInterval()"), "process.nextTick()", "Node.js"),
            new Question(HARD, "Which module helps handle streams transformations?",
                    Arrays.asList("stream.Transform", "stream.Readable", "stream.Writable", "fs"), "stream.Transform", "Node.js"),
            new Question(HARD, "Which method writes to stream asynchronously?",
                    Arrays.asList("stream.write()", "stream.end()", "stream.flush()", "stream.append()"), "stream.write()", "Node.js"),
            new Question(HARD, "Which method closes writable stream?",
                    Arrays.asList("stream.end()", "stream.close()", "stream.destroy()", "stream.flush()"), "stream.end()", "Node.js"),
            new Question(HARD, "Which Node.js API handles TLS/SSL?",
                    Arrays.asList("tls", "https", "crypto", "net"), "tls", "Node.js"),
            new Question(HARD, "Which module provides cryptography functionality?",
                    Arrays.asList("crypto", "tls", "https", "fs"), "crypto", "Node.js"),
            new Question(HARD, "Which method generates random bytes?",
                    Arrays.asList("crypto.randomBytes()", "crypto.generate()", "crypto.create()", "crypto.bytes()"), "crypto.randomBytes()", "Node.js"),
            new Question(HARD, "Which method encrypts data using cipher?",
                    Arrays.asList("crypto.createCipher()", "crypto.encrypt()", "crypto.cipher()", "crypto.encode()"), "crypto.createCipher()", "Node.js"),
            new Question(HARD, "Which module helps compress/decompress streams?",
                    Arrays.asList("zlib", "stream", "fs", "http"), "zlib", "Node.js"),
            new Question(HARD, "Which API creates readable stream from file?",
                    Arrays.asList("fs.createReadStream()", "fs.readFile()", "fs.readFileSync()", "fs.stream()"), "fs.createReadStream()", "Node.js"),
            new Question(HARD, "Which API creates writable stream to file?",
                    Arrays.asList("fs.createWriteStream()", "fs.writeFile()", "fs.writeFileSync()", "fs.stream()"), "fs.createWriteStream()", "Node.js"),
            new Question(HARD, "Which method parses JSON asynchronously?",
                    Arrays.asList("JSON.parse()", "fs.readFile()", "JSON.stringify()", "Buffer.from()"), "JSON.parse()", "Node.js"),
            new Question(HARD, "Which API schedules microtasks in Node.js?",
                    Arrays.asList("process.nextTick()", "setImmediate()", "setTimeout()", "setInterval()"), "process.nextTick()", "Node.js"),
            new Question(HARD, "Which API executes callback after I/O events in current event loop?",
                    Arrays.asList("setImmediate()", "process.nextTick()", "setTimeout()", "setInterval()"), "setImmediate()", "Node.js"),
            new Question(HARD, "Which Node.js API handles HTTP2 protocol?",
                    Arrays.asList("http2", "http", "https", "net"), "http2", "Node.js"),
            new Question(HARD, "Which Node.js module helps manage child processes?",
                    Arrays.asList("child_process", "cluster", "worker_threads", "process"), "child_process", "Node.js"),
            new Question(HARD, "Which method listens for TCP connections?",
                    Arrays.asList("server.listen()", "server.start()", "server.bind()", "server.open()"), "server.listen()", "Node.js"),
            new Question(HARD, "Which Node.js API helps implement worker threads?",
                    Arrays.asList("worker_threads", "child_process", "cluster", "threads"), "worker_threads", "Node.js"),
            new Question(HARD, "Which Node.js module is used to debug applications?",
                    Arrays.asList("inspector", "console", "debug", "trace"), "inspector", "Node.js"),
            new Question(HARD, "Which API executes script in a new V8 context?",
                    Arrays.asList("vm.runInNewContext()", "vm.run()", "eval()", "Function()"), "vm.runInNewContext()", "Node.js"),
            new Question(HARD, "Which API handles TLS connections?",
                    Arrays.asList("tls.connect()", "https.connect()", "net.connect()", "crypto.connect()"), "tls.connect()", "Node.js"),
            new Question(HARD, "Which method returns the size of a Buffer in Node.js?",
                    Arrays.asList("buffer.length", "buffer.size()", "Buffer.length()", "Buffer.size"), "buffer.length", "Node.js"),
            new Question(HARD, "Which method listens for unhandled promise rejections?",
                    Arrays.asList("process.on('unhandledRejection')", "process.catch()", "process.rejection()", "process.promise()"), "process.on('unhandledRejection')", "Node.js"),
            new Question(HARD, "Which method returns the uptime of a Node.js process?",
                    Arrays.asList("process.uptime()", "process.time()", "process.duration()", "process.runTime()"), "process.uptime()", "Node.js"),
            new Question(HARD, "Which method schedules immediate execution of a function after the current poll phase?",
                    Arrays.asList("setImmediate()", "setTimeout()", "process.nextTick()", "setInterval()"), "setImmediate()", "Node.js"),
            new Question(HARD, "Which method returns the platform of the operating system in Node.js?",
                    Arrays.asList("process.platform", "os.platform()", "process.os", "os.type()"), "process.platform", "Node.js"),
            new Question(HARD, "Which method normalizes a file path in Node.js?",
                    Arrays.asList("path.normalize()", "path.resolve()", "path.join()", "path.clean()"), "path.normalize()", "Node.js"),
            new Question(HARD, "Which method converts a file path to an absolute path?",
                    Arrays.asList("path.resolve()", "path.join()", "path.absolute()", "path.normalize()"), "path.resolve()", "Node.js"),
            new Question(HARD, "Which module provides event-driven programming utilities?",
                    Arrays.asList("events", "stream", "util", "process"), "events", "Node.js"),
            new Question(HARD, "Which method inherits from EventEmitter in Node.js?",
                    Arrays.asList("util.inherits()", "events.inherit()", "Object.create()", "class extends"), "util.inherits()", "Node.js"),
            new Question(HARD, "Which Node.js API provides a way to perform asynchronous DNS lookups?",
                    Arrays.asList("dns.promises", "net", "os", "http"), "dns.promises", "Node.js"),
            new Question(HARD, "Which method reads a file as a stream and emits 'data' events?",
                    Arrays.asList("fs.createReadStream()", "fs.readFile()", "fs.open()", "fs.read()"), "fs.createReadStream()", "Node.js")

        
        		
        		);

        for (Question q : questions) {
            if (!questionRepository.existsByTextAndSubject(q.getText(), q.getSubject())) {
                questionRepository.save(q);
            }
        }

        System.out.println("All NodeJS EASY, MEDIUM, HARD questions loaded successfully (no duplicates)!");
    }
}