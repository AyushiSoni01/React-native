import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';

type Winner = 'x' | 'o' | 'Draw' | null;

const winningConditions = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

const checkWin = (newBoard: string[]) => {
  for(let pattern of winningConditions){
    const [a,b,c] = pattern;
    if(
      newBoard[a] &&
      newBoard[a] === newBoard[b] &&
      newBoard[a] === newBoard[c]
    ){
      return newBoard[a] as 'x' | 'o'
    }
  }
  return null;
}



const App = () => {

  const [board, setBoard] = useState(Array(9).fill(''))
  const [winner, setWinner] = useState<Winner>(null)
  const [currentPlayer, setCurrentPlayer] = useState('x')

  const handlePress = (index : number) => {

  if(board[index] || winner){ return; }

  const newBoard = [...board]
  newBoard[index] = currentPlayer
  setBoard(newBoard)

  const win = checkWin(newBoard)
  if(win){
    setWinner(win)
  }else if(!newBoard.includes('')){
    setWinner('Draw')
  }else{
    setCurrentPlayer(currentPlayer === 'x'? 'o' : 'x')
  }
}

  const resetGame = () => {
  setBoard(Array(9).fill(''))
  setWinner(null)
  setCurrentPlayer('x')
}

  return (
  <SafeAreaView style={styles.container}>
    
    {/* Header */}
    <View style={styles.header}>
      <Text style={styles.title}>Tic Tac Toe</Text>

      {!winner ? (
        <Text style={styles.turnText}>
          Turn:{" "}
          <Text
            style={[
              styles.turnPlayer,
              currentPlayer === 'x' ? styles.xText : styles.oText,
            ]}
          >
            {currentPlayer.toUpperCase()}
          </Text>
        </Text>
      ) : (
        <Text style={styles.winnerText}>
          {winner === 'Draw'
            ? 'It’s a Draw!'
            : `Winner: ${winner.toUpperCase()}!`}
        </Text>
      )}
    </View>

    {/* Board */}
    <View style={styles.board}>
      {board.map((cell, index) => (
        <Pressable
          key={index}
          style={styles.cell}
          onPress={() => handlePress(index)}
          disabled={!!cell || !!winner}
        >
          <Text
            style={[
              styles.cellText,
              cell === 'x' && styles.xText,
              cell === 'o' && styles.oText,
            ]}
          >
            {cell.toUpperCase()}
          </Text>
        </Pressable>
      ))}
    </View>

    {/* Reset Button */}
    <Pressable style={styles.resetButton} onPress={resetGame}>
      <Text style={styles.resetText}>Reset Game</Text>
    </Pressable>

  </SafeAreaView>
)

}

export default App

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a', // dark slate
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 40,
  },

  /* Header */
  header: {
    alignItems: 'center',
  },

  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#f8fafc',
    marginBottom: 8,
  },

  turnText: {
    fontSize: 18,
    color: '#cbd5f5',
  },

  turnPlayer: {
    fontWeight: 'bold',
  },

  winnerText: {
    fontSize: 22,
    fontWeight: '600',
    color: '#22c55e',
    marginTop: 6,
  },

  /* Board */
  board: {
    width: 300,
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: '#020617',
    borderRadius: 16,
    padding: 8,
  },

  cell: {
    width: '33.33%',
    aspectRatio: 1,
    borderWidth: 1,
    borderColor: '#334155',
    justifyContent: 'center',
    alignItems: 'center',
    height: '33.33%'
  },

  cellText: {
    fontSize: 42,
    fontWeight: '700',
  },

  xText: {
    color: '#38bdf8', // blue
  },

  oText: {
    color: '#fb7185', // pink/red
  },

  /* Reset Button */
  resetButton: {
    backgroundColor: '#1e293b',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
  },

  resetText: {
    color: '#f8fafc',
    fontSize: 16,
    fontWeight: '600',
  },
})

