import { paginateScan } from '@aws-sdk/lib-dynamodb';
import type { APIGatewayProxyWebsocketEventV2 } from 'aws-lambda';
import { dynamoClient } from '../clients/dynamoClient';
import { env } from '../config/env';
import { PostToConnectionCommand } from '@aws-sdk/client-apigatewaymanagementapi';
import { apigwClient } from '../clients/apigwClient';

export async function handler(event: APIGatewayProxyWebsocketEventV2) {
  const { message } = JSON.parse(event.body ?? '{}');

  const paginator = paginateScan(
    { client: dynamoClient },
    { TableName: env.connectionsTable },
  );

  for await (const { Items = [] } of paginator) {
    await Promise.allSettled(Items.map(async item => {
      const command = new PostToConnectionCommand({
        ConnectionId: item.connectionId,
        Data: JSON.stringify(message),
      });

      await apigwClient.send(command);
    }));


  }

  return { statusCode: 204 };
}
