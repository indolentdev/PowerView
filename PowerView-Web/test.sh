#!/bin/bash

#ng test
#ng test --watch=false
ng test --no-watch --no-progress
retVal=$?
if [ $retVal -ne 0 ]
then
  echo ng test returned $retVal
  cd ..
  exit 1
fi

