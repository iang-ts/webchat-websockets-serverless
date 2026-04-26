import type { APIGatewayProxyWebsocketEventV2 } from 'aws-lambda';
import { ConnectController } from '../controllers/ConnectController';
import { DisconnectController } from '../controllers/DisconnectController';

type RouteKey = '$connect' | '$disconnect';

export async function handler(event: APIGatewayProxyWebsocketEventV2) {
  const routeKey = event.requestContext.routeKey as RouteKey;

  if (routeKey === '$connect') {
    await ConnectController.handle(event);
  }

  if (routeKey === '$disconnect') {
    await DisconnectController.handle(event);
  }

  return {
    statusCode: 200,
  };
}
