#Toteuta Flask-taustapalvelu, joka saa URL-osoitteessa englanninkielisen sanan ja palauttaa sen suomenkielisen 
#käännöksen JSON-muodossa. Tallenna englanti–suomi-sanakirja levylle erilliseen JSON-tiedostoon. (10p) 
#- Esimerkiksi sanan ”hello” GET-pyynnön http://127.0.0.1:3000/translate/hello on palautettava: 
#json { "English": "hello", "Finnish": "hei" }
#Tallenna sanakirja erilliseen dictionary.json-tiedostoon
#Haku ei saa erotella isoja ja pieniä kirjaimia.
#Jos sanaa ei löydy, palauta JSON-muotoinen virheilmoitus HTTP-tilakoodilla 404, esimerkiksi:
#"error": "Word not found"

import json
from flask import Flask, Response
import os

app = Flask(__name__)
@app.route('/translate/<sanaeng>')

def sanakirja(sanaeng):
    try: 
        print(os.getcwd())
        with open("ohjelmisto2/python&flaskteht2/dictionary.json", "r") as tiedosto:
            kaannos = json.load(tiedosto)
        sanaeng_lowcase = sanaeng.lower()
        sanasuom = kaannos[sanaeng_lowcase]
        response = {
            "English" : sanaeng_lowcase,
            "Finnish" : sanasuom,
        }
        return response
    
    except KeyError:
        response = {
            "error": "Word not found",
        }

        json_response = json.dumps(response)
        http_response = Response(response=json_response, status=404, mimetype="application/json")
        return http_response

if __name__ == '__main__':
    app.run(use_reloader=True, host='127.0.0.1', port=3000)