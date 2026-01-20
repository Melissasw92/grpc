const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const loadPackageDefinition = protoLoader.loadSync('helloworld.proto', {
  keepCase: true,
  longs: String,
    enums: String,
    defaults: true,
    oneofs: true
    });

    const hello_world_proto = grpc.loadPackageDefinition(loadPackageDefinition).hello_world;

    const client = new hello_world_proto.Greeter('0.0.0.0:50051', grpc.credentials.createInsecure());

    client.sayHello({ 
        name: 'Melissa'
    }, function (err, response) {
        if (err) {
            console.error('Error:', err);
        } else {
            console.log('Response: ' + response.message);
        }
    })

   const pokedexStream = client.getPokedexStream({})

   pokedexStream.on('data', (pokemon) => {
        console.log('Pokemon: ' + pokemon.name);
   })

   pokedexStream.on('end', () => {
    console.log('End of Pokedex Stream');
    client.close();
    })