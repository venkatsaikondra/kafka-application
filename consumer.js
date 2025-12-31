const kafka=require('./client')
async function init(){
    consumer=kafka.consumer({
        groupId:user1,

    })
    await consumer.connect();
    await consumer.subscribe({topics:['rider-updates']});
    await consumer.run({
        eachMessage:async({
            
        })
    })
}