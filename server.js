const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

function waitOneSecond() {
    return new Promise (resolve => setTimeout(resolve, 1000));
}

const loadPackageDefinition = protoLoader.loadSync('helloworld.proto', {
  keepCase: true,
  longs: String,
    enums: String,
    defaults: true,
    oneofs: true
    });


const hello_world_proto = grpc.loadPackageDefinition(loadPackageDefinition).hello_world;

function sayHello(call, callback) {
  callback(null, { message: 'Hello ' + call.request.name });
}

async function getPokedexStream(call) {
    const pokedex = [
        "Eevee",
        "Bulbasaur",
        "Charmander",
        "Squirtle",
        "Pikachu"
    ]
    for (const pokemon of pokedex) {
        call.write({ name: pokemon });
        await waitOneSecond();
    }
    call.end();
}

    

const server = new grpc.Server();
server.addService(hello_world_proto.Greeter.service, { 
    sayHello: sayHello,
    getPokedexStream: getPokedexStream
});
server.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), (err) => {
    if (err != null) {
        return console.error(err);
    }
    console.log('grpc listening on port 50051');
});