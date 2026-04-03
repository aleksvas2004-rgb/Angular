from flask import Flask, request, jsonify
import pymysql
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

app.config['MYSQL_HOST'] = 'localhost'
app.config['MYSQL_USER'] = 'root'
app.config['MYSQL_PASSWORD'] = ''
app.config['MYSQL_DB'] = 'ogloszenia'

def connection():
    h = app.config['MYSQL_HOST']
    d = app.config['MYSQL_DB']
    u = app.config['MYSQL_USER']
    p = app.config['MYSQL_PASSWORD']
    link = pymysql.connect(host=h, user=u, password=p, database=d)
    return link

@app.route('/api/read_k', methods=['GET'])
def read_kategorie():
    try:
        dane = []
        link = connection()
        cursor = link.cursor()
        cursor.execute('SELECT id,nazwa FROM kategorie')
        for row in cursor.fetchall():
            dane.append({'id': row[0], 'nazwa': row[1]})
        link.close()
        return jsonify(dane), 200
    except Exception as e:
        return jsonify({'error': True, 'message': f'Mamy blad: {e}'}), 500

@app.route('/api/read_u', methods=['GET'])
def read_uzytkowniki():
    try:
        dane = []
        link = connection()
        cursor = link.cursor()
        cursor.execute('SELECT * FROM uzytkownik')
        for row in cursor.fetchall():
            dane.append({'id': row[0], 'imie': row[1], 'nazwisko': row[2], 'telefon': row[3],'email': row[4],})
        link.close()
        return jsonify(dane), 200
    except Exception as e:
        return jsonify({'error': True, 'message': f'Mamy blad: {e}'}), 500

@app.route('/api/read_o/<int:kategoria>', methods=['GET'])
def get_item(kategoria):
    try:
        dane = []
        link = connection()
        cursor = link.cursor()
        cursor.execute(
            'SELECT o.id, o.tytul, o.tresc, u.telefon, o.kategoria '
            'FROM ogloszenie AS o '
            'JOIN uzytkownik AS u ON o.uzytkownik_id = u.id '
            'WHERE o.kategoria = %s',
            (kategoria)
        )
        for row in cursor.fetchall():
            dane.append({'id': row[0], 'tytul': row[1], 'tresc': row[2], 'telefon': row[3], 'kategoria': row[4]})
        link.close()
        return jsonify(dane), 200
    except Exception as e:
        return jsonify({'error': True, 'message': f'Mamy blad: {e}'}), 500

@app.route('/api/create', methods=['POST'])
def add_item():
    try:
        dane = request.get_json()
        uzytkownik_id = dane.get('id')
        kategoria = dane.get('kategoria')
        tytul = dane.get('tytul')
        tresc = dane.get('tresc')
        link = connection()
        cursor = link.cursor()
        cursor.execute(
            'INSERT INTO ogloszenie(uzytkownik_id, kategoria, tytul, tresc) VALUES(%s, %s, %s, %s)',
            (uzytkownik_id, kategoria, tytul, tresc)
        )
        link.commit()
        cursor.close()
        link.close()
        return jsonify({'dodano': 1}), 201
    except Exception as e:
        return jsonify({'error': True, 'message': f'Mamy blad: {e}'}), 500

if __name__ == '__main__':
    app.run(debug=True, port=3000)
