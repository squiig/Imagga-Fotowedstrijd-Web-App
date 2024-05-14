const amqp = require('amqplib/callback_api');

const publishDirectExchange = (message, exchange, routingKey) => {
    
    amqp.connect(`amqp://${process.env.RABBITMQ || 'rabbitmq'}${process.env.RMQPORT || '5672'}`, function(error0, connection) {
    if (error0) {
        throw error0;
    }
    connection.createChannel(function(error1, channel) {
        if (error1) {
        throw error1;
        }
    
        channel.assertExchange(exchange, 'direct', {
          durable: false
        });

        channel.publish(exchange, routingKey, Buffer.from(message));
        console.log(" [x] Sent %s with key:" , message, routingKey);
    });

    setTimeout(function() {
        connection.close();
        process.exit(0);
    }, 500);
    });
  }

module.exports.publishDirectExchange = publishDirectExchange
